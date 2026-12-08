"""Unit tests for the open-window damper and the health tracker."""

from __future__ import annotations

import datetime as dt

from custom_components.luna_climate.monitor import (
    PHASE_HOLD,
    PHASE_RAMP,
    HealthTracker,
    TemperatureTrail,
    WindowDamper,
    ceil_half,
)

T0 = dt.datetime(2026, 12, 8, 17, 0, tzinfo=dt.UTC)
HOUR = dt.timedelta(minutes=60)


def at(minutes: float) -> dt.datetime:
    return T0 + dt.timedelta(minutes=minutes)


class Room:
    """Feeds readings minute by minute, like the engine does."""

    def __init__(self, drop: float = 1.0, target: float | None = 21.5) -> None:
        self.trail = TemperatureTrail()
        self.damper = WindowDamper()
        self.drop = drop
        self.target = target

    def reading(self, minute: float, value: float) -> None:
        now = at(minute)
        self.trail.add(now, value)
        self.damper.update(self.trail, value, now, self.drop, self.target)

    @property
    def phase(self) -> str | None:
        return self.damper.state.phase if self.damper.state else None


def test_ceil_half() -> None:
    assert ceil_half(20.2) == 20.5
    assert ceil_half(20.5) == 20.5
    assert ceil_half(20.51) == 21.0


def test_slow_cooling_is_not_a_window() -> None:
    room = Room()
    for minute in range(0, 60):
        room.reading(minute, 21.5 - minute * 0.05)  # 0.5 °C per 10 min
    assert room.phase is None
    assert room.damper.cap(21.5) == 21.5


def test_window_hold_then_gentle_ramp() -> None:
    room = Room()
    for minute in range(0, 5):
        room.reading(minute, 21.5)
    # Window open: down 1.3 °C within four minutes.
    room.reading(5, 21.0)
    assert room.phase is None
    room.reading(7, 20.5)
    assert room.phase == PHASE_HOLD
    assert room.damper.cap(21.5) is None  # heating off
    room.reading(9, 20.2)
    # Window closed: no new low for five minutes -> ramp.
    room.reading(13, 20.3)
    assert room.phase == PHASE_HOLD
    room.reading(14, 20.4)
    assert room.phase == PHASE_RAMP
    # Cap: measured 20.4 + 0.5 -> 21.0
    assert room.damper.cap(21.5) == 21.0
    # Ten minutes later the margin grows to 1.0: 20.8 + 1.0 -> 22.0 >= 21.5
    room.reading(20, 20.7)
    assert room.damper.cap(21.5) == 21.0
    room.reading(24, 20.8)
    assert room.phase is None
    assert room.damper.cap(21.5) == 21.5


def test_hold_ends_after_max_hold_even_if_still_falling() -> None:
    room = Room(drop=0.5)
    room.reading(0, 21.5)
    room.reading(2, 20.9)
    assert room.phase == PHASE_HOLD
    for minute in range(3, 48):
        room.reading(minute, 20.9 - (minute - 2) * 0.06)
    assert room.phase == PHASE_RAMP


def test_new_drop_during_ramp_holds_again() -> None:
    room = Room()
    room.reading(0, 21.5)
    room.reading(3, 20.3)
    assert room.phase == PHASE_HOLD
    room.reading(9, 20.3)
    assert room.phase == PHASE_RAMP
    # The original drop is still within ten minutes: not a new window.
    room.reading(10, 20.4)
    assert room.phase == PHASE_RAMP
    # A second airing.
    room.reading(12, 19.3)
    assert room.phase == PHASE_HOLD


def test_detection_off_with_zero_threshold_and_for_off_zones() -> None:
    room = Room(drop=0)
    room.reading(0, 21.5)
    room.reading(3, 18.0)
    assert room.phase is None

    room = Room(target=None)
    room.reading(0, 21.5)
    room.reading(3, 18.0)
    assert room.phase is None


def health(
    tracker: HealthTracker,
    minute: float,
    measured: float | None,
    target: float | None = 21.5,
    heating: bool = False,
    unresponsive: bool = False,
    suspended: str | None = None,
) -> str:
    return tracker.update(at(minute), target, measured, heating, HOUR, 1.0, unresponsive, suspended)


def test_not_reaching_after_the_timeout() -> None:
    tracker = HealthTracker()
    assert health(tracker, 0, 19.0) == "ok"
    assert health(tracker, 59, 20.5) == "ok"
    assert health(tracker, 60, 20.9) == "not_reaching"
    assert tracker.as_dict()["problem_since"] == at(0).isoformat()
    # Within the tolerance counts as reached.
    assert health(tracker, 61, 21.3) == "ok"


def test_a_new_target_restarts_the_clock() -> None:
    tracker = HealthTracker()
    health(tracker, 0, 19.0)
    assert health(tracker, 50, 19.5, target=22.0) == "ok"
    assert health(tracker, 100, 19.5, target=22.0) == "ok"
    assert health(tracker, 110, 19.5, target=22.0) == "not_reaching"


def test_dropping_below_after_reaching_counts_from_the_drop() -> None:
    tracker = HealthTracker()
    health(tracker, 0, 21.5)
    health(tracker, 90, 20.0)  # fell below at minute 90
    assert health(tracker, 149, 20.0) == "ok"
    assert health(tracker, 150, 20.0) == "not_reaching"


def test_overshoot_after_reaching() -> None:
    tracker = HealthTracker()
    health(tracker, 0, 21.5)
    assert health(tracker, 5, 22.6) == "ok"
    assert health(tracker, 14, 22.7) == "ok"
    assert health(tracker, 15, 22.7) == "overshoot"
    assert health(tracker, 16, 22.4) == "ok"


def test_cooling_down_after_a_lower_target_is_not_an_overshoot() -> None:
    tracker = HealthTracker()
    health(tracker, 0, 22.0, target=22.0)
    # Target lowered to 18; the room takes its time.
    for minute in range(1, 120, 5):
        assert health(tracker, minute, 22.0 - minute * 0.02, target=18.0) == "ok"
    # Once it has settled at 18, warming well past it again is an overshoot.
    health(tracker, 200, 18.1, target=18.0)
    health(tracker, 210, 19.2, target=18.0)
    assert health(tracker, 220, 19.2, target=18.0) == "overshoot"


def test_heating_above_target_is_an_overshoot_even_without_reaching() -> None:
    tracker = HealthTracker()
    health(tracker, 0, 23.0, target=18.0, heating=True)
    assert health(tracker, 10, 23.0, target=18.0, heating=True) == "overshoot"


def test_unresponsive_wins_and_suspension_resets() -> None:
    tracker = HealthTracker()
    health(tracker, 0, 19.0)
    assert health(tracker, 60, 19.0, unresponsive=True) == "unresponsive"
    assert health(tracker, 61, 19.0, suspended="pause") == "ok"
    assert tracker.as_dict()["monitoring"] == "suspended"
    # Back from the pause: a fresh hour.
    assert health(tracker, 62, 19.0) == "ok"
    assert health(tracker, 121, 19.0) == "ok"
    assert health(tracker, 122, 19.0) == "not_reaching"
    assert health(tracker, 123, None) == "unknown"
