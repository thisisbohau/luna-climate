"""Command monitoring and open-window damping for Luna Climate.

Deliberately free of any Home Assistant import, like ``schedule.py``, so
the logic can be exercised standalone. The engine feeds both classes one
reading per apply (every minute, plus on every relevant state change).

**Open-window damping.** Opening a window in winter drops the room
temperature by a degree or more within minutes. Thermostats react to that
immediately: the gap between target and reading is suddenly large, so the
valve opens fully -- heating the open window, and still running at full
blast after the window is closed, although the room would recover most of
the drop on its own from the warm walls and furniture.

:class:`WindowDamper` recognises the signature -- a fall of at least the
zone's ``window_drop`` within ``WINDOW_DROP_WINDOW`` -- and then:

1. **hold**: heating stays off while the temperature keeps falling. Once
   it has not set a new low for ``WINDOW_STABLE`` (the window is closed,
   or the room has settled) -- or after ``WINDOW_MAX_HOLD`` at the latest
   -- it moves on to
2. **ramp**: the setpoint sent to the devices is capped at the measured
   temperature plus a margin. The margin starts at ``RAMP_START`` and grows
   by ``RAMP_STEP`` every ``RAMP_INTERVAL``, so the valve sees only a small
   gap and opens gently. As soon as the cap reaches the real target the
   zone is back to normal.

A new sharp drop during the ramp starts over with hold.

**Command monitoring.** :class:`HealthTracker` watches whether the zone
actually does what it is told:

* *not reaching* -- the measured temperature stays more than
  ``REACH_TOLERANCE`` below the target for the zone's ``reach_timeout``
  (counted from the target change, or from when the room fell below it);
* *overshoot* -- the measured temperature is more than the zone's
  ``overshoot`` threshold above the target for ``OVERSHOOT_DELAY``, after
  the room had reached the target or while something is still heating.
  A room that is simply still cooling down after the target was lowered is
  not an overshoot.

The tracker only reports; notifying anyone is left to automations.
"""

from __future__ import annotations

import datetime as dt
import math
from collections import deque
from dataclasses import dataclass
from typing import Any

from .const import (
    HEALTH_NOT_REACHING,
    HEALTH_OK,
    HEALTH_OVERSHOOT,
    HEALTH_UNKNOWN,
    HEALTH_UNRESPONSIVE,
)

# --- open-window damping ---------------------------------------------------

#: The period a fall of ``window_drop`` must happen within.
WINDOW_DROP_WINDOW = dt.timedelta(minutes=10)
#: How long the temperature must stop setting new lows before the ramp.
WINDOW_STABLE = dt.timedelta(minutes=5)
#: The longest heating is held off, window closed or not.
WINDOW_MAX_HOLD = dt.timedelta(minutes=45)
#: First margin above the measured temperature during the ramp (°C).
RAMP_START = 0.5
#: How much the margin grows per step (°C).
RAMP_STEP = 0.5
#: Time between ramp steps.
RAMP_INTERVAL = dt.timedelta(minutes=10)
#: How much temperature history is kept per zone.
TRAIL_KEEP = dt.timedelta(minutes=20)
#: A reading is stored at most this often unless it changed.
TRAIL_MIN_GAP = dt.timedelta(seconds=30)

PHASE_HOLD = "hold"
PHASE_RAMP = "ramp"

# --- command monitoring ------------------------------------------------------

#: How close to the target counts as reached (°C).
REACH_TOLERANCE = 0.3
#: How long an overshoot must last before it is reported.
OVERSHOOT_DELAY = dt.timedelta(minutes=10)

#: Why monitoring is paused for a zone (``None`` = active).
SUSPEND_OFF = "off"
SUSPEND_PAUSE = "pause"
SUSPEND_WINDOW = "window"
SUSPEND_MAX = "max"


def ceil_half(value: float) -> float:
    """Round up to the next half degree."""
    return math.ceil(round(value * 2, 6)) / 2


class TemperatureTrail:
    """The recent readings of one zone."""

    def __init__(self) -> None:
        """Start empty."""
        self._points: deque[tuple[dt.datetime, float]] = deque()

    def add(self, now: dt.datetime, value: float) -> None:
        """Record a reading, dropping what is too old to matter."""
        if self._points:
            last_time, last_value = self._points[-1]
            if value == last_value and now - last_time < TRAIL_MIN_GAP:
                return
        self._points.append((now, value))
        while self._points and now - self._points[0][0] > TRAIL_KEEP:
            self._points.popleft()

    def peak(self, since: dt.datetime) -> float | None:
        """The highest reading at or after ``since``."""
        values = [value for time, value in self._points if time >= since]
        return max(values) if values else None


@dataclass
class WindowState:
    """A detected open window and how far recovery has got."""

    phase: str
    since: dt.datetime
    low: float
    low_at: dt.datetime
    ramp_since: dt.datetime | None = None
    ramp_steps: int = 0
    next_step_at: dt.datetime | None = None
    setpoint: float | None = None

    def as_dict(self) -> dict[str, Any]:
        """For entity attributes."""
        return {
            "phase": self.phase,
            "since": self.since.isoformat(),
            "low": self.low,
            "ramp_since": self.ramp_since.isoformat() if self.ramp_since else None,
            "setpoint": self.setpoint,
        }


class WindowDamper:
    """Open-window detection and gentle recovery for one zone."""

    def __init__(self) -> None:
        """Nothing detected yet."""
        self.state: WindowState | None = None

    def update(
        self,
        trail: TemperatureTrail,
        measured: float | None,
        now: dt.datetime,
        drop: float,
        target: float | None,
    ) -> None:
        """Advance the state machine with the latest reading.

        ``target`` is what the zone is heading for, ``None`` when it is
        off -- an off zone has nothing to damp, so any state is dropped.
        """
        if drop <= 0 or target is None or measured is None:
            self.state = None
            return

        state = self.state
        if state is None:
            if self._sharp_drop(trail, measured, now - WINDOW_DROP_WINDOW, drop):
                self.state = WindowState(PHASE_HOLD, now, measured, now)
            return

        if state.phase == PHASE_HOLD:
            if measured < state.low - 0.05:
                state.low, state.low_at = measured, now
            if now - state.low_at >= WINDOW_STABLE or now - state.since >= WINDOW_MAX_HOLD:
                state.phase = PHASE_RAMP
                state.ramp_since = now
                self._step(measured, target, now)
            return

        # Ramp. Only falls since the ramp began count as a new window: the
        # original drop is still inside the detection period at first.
        since = max(now - WINDOW_DROP_WINDOW, state.ramp_since or now)
        if self._sharp_drop(trail, measured, since, drop):
            self.state = WindowState(PHASE_HOLD, now, measured, now)
            return
        if state.next_step_at is not None and now >= state.next_step_at:
            self._step(measured, target, now)
        elif state.setpoint is not None and state.setpoint >= target - 0.05:
            self.state = None

    @staticmethod
    def _sharp_drop(
        trail: TemperatureTrail, measured: float, since: dt.datetime, drop: float
    ) -> bool:
        peak = trail.peak(since)
        return peak is not None and peak - measured >= drop - 1e-9

    def _step(self, measured: float, target: float, now: dt.datetime) -> None:
        """Raise the ramp cap by one step; finish once it meets the target."""
        state = self.state
        assert state is not None
        margin = RAMP_START + RAMP_STEP * state.ramp_steps
        state.setpoint = min(target, ceil_half(measured + margin))
        state.ramp_steps += 1
        state.next_step_at = now + RAMP_INTERVAL
        if state.setpoint >= target - 0.05:
            self.state = None

    def cap(self, target: float) -> float | None:
        """The setpoint to send instead of ``target``.

        ``None`` means heating stays off (hold); without a window the
        target is returned unchanged.
        """
        if self.state is None:
            return target
        if self.state.phase == PHASE_HOLD:
            return None
        if self.state.setpoint is None:
            return target
        return min(target, self.state.setpoint)


@dataclass
class HealthTracker:
    """Whether one zone reaches -- and keeps -- the target it is sent."""

    target: float | None = None
    period_start: dt.datetime | None = None
    deficit_since: dt.datetime | None = None
    reached: bool = False
    was_below: bool = False
    above_since: dt.datetime | None = None
    state: str = HEALTH_OK
    since: dt.datetime | None = None
    suspended: str | None = None
    measured: float | None = None

    def _reset(self) -> None:
        self.target = None
        self.period_start = None
        self.deficit_since = None
        self.reached = False
        self.was_below = False
        self.above_since = None

    def update(
        self,
        now: dt.datetime,
        target: float | None,
        measured: float | None,
        heating: bool,
        reach_timeout: dt.timedelta,
        overshoot: float,
        unresponsive: bool,
        suspended: str | None,
    ) -> str:
        """Re-evaluate the zone; returns the new health state."""
        self.measured = measured
        self.suspended = suspended
        if suspended is not None or target is None:
            self._reset()
            state = HEALTH_UNRESPONSIVE if unresponsive else HEALTH_OK
        elif measured is None:
            self._reset()
            state = HEALTH_UNRESPONSIVE if unresponsive else HEALTH_UNKNOWN
        else:
            if self.target is None or abs(self.target - target) > 0.05:
                self._reset()
                self.target = target
                self.period_start = now

            if measured < target - REACH_TOLERANCE:
                self.was_below = True
                if self.deficit_since is None:
                    self.deficit_since = now
            else:
                self.deficit_since = None
                # Reached means: got into the target band, or came up to it
                # from below. A room that is still above a lowered target
                # has not "reached" it, so it cannot overshoot it either.
                if measured <= target + REACH_TOLERANCE or self.was_below:
                    self.reached = True

            not_reaching = (
                self.deficit_since is not None
                and self.period_start is not None
                and now - max(self.period_start, self.deficit_since) >= reach_timeout
            )

            over = overshoot > 0 and measured > target + overshoot and (self.reached or heating)
            if over:
                if self.above_since is None:
                    self.above_since = now
            else:
                self.above_since = None
            overshooting = self.above_since is not None and now - self.above_since >= OVERSHOOT_DELAY

            if unresponsive:
                state = HEALTH_UNRESPONSIVE
            elif overshooting:
                state = HEALTH_OVERSHOOT
            elif not_reaching:
                state = HEALTH_NOT_REACHING
            else:
                state = HEALTH_OK

        if state != self.state or self.since is None:
            self.state = state
            self.since = now
        return state

    def as_dict(self) -> dict[str, Any]:
        """For entity attributes."""
        problem_since: dt.datetime | None = None
        if self.state == HEALTH_NOT_REACHING and self.period_start and self.deficit_since:
            problem_since = max(self.period_start, self.deficit_since)
        elif self.state == HEALTH_OVERSHOOT:
            problem_since = self.above_since
        deviation = (
            round(self.measured - self.target, 2)
            if self.measured is not None and self.target is not None
            else None
        )
        return {
            "state": self.state,
            "since": self.since.isoformat() if self.since else None,
            "monitoring": "suspended" if self.suspended else "active",
            "suspended_reason": self.suspended,
            "target": self.target,
            "measured": self.measured,
            "deviation": deviation,
            "target_since": self.period_start.isoformat() if self.period_start else None,
            "problem_since": problem_since.isoformat() if problem_since else None,
        }
