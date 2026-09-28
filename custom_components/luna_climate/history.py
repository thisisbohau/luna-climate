"""Heating time and a short temperature history for every zone.

Two things are kept, in their own store so the main one stays small:

* **Heating seconds per zone per local day**, for the last two weeks. Added
  up on every engine tick (once a minute) from whether the zone was
  heating since the previous tick. This drives "heating hours today" and
  the 7-day average.
* **One sample per zone every five minutes** for the last 48 hours:
  measured temperature, target and whether it heated. This is what the
  overview card draws. It is deliberately not the recorder: one compact
  row per five minutes per zone is a few kilobytes for the whole house,
  whereas the recorder's history of a climate entity carries every
  attribute of every change.

On the first run for a zone both are filled from the recorder's history of
the zone's own climate entity (if the recorder is running), so the card has
something to show straight away rather than after a week.
"""

from __future__ import annotations

import datetime as dt
import logging
from dataclasses import dataclass
from typing import Any

from homeassistant.components.climate import HVACAction
from homeassistant.core import HomeAssistant, State
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

HISTORY_KEY = f"{DOMAIN}.history"
SAMPLE_SECONDS = 300
KEEP_SAMPLES = dt.timedelta(hours=48)
KEEP_HEAT_DAYS = 14
AVG_DAYS = 7
SAVE_DELAY = 120


@dataclass(frozen=True, slots=True)
class Reading:
    """One zone at one moment."""

    temperature: float | None
    target: float | None
    heating: bool


def _bucket(moment: dt.datetime) -> int:
    ts = int(moment.timestamp())
    return ts - ts % SAMPLE_SECONDS


def _round(value: float | None) -> float | None:
    return None if value is None else round(float(value), 2)


class LunaHistory:
    """Keeps and serves heating time and temperature samples."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Set up an empty history."""
        self.hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, 1, HISTORY_KEY)
        self._data: dict[str, Any] = {"samples": {}, "heating": {}, "backfilled": []}
        #: zone -> (when last recorded, whether it was heating then)
        self._last: dict[str, tuple[dt.datetime, bool]] = {}

    async def async_load(self) -> None:
        """Load what was kept across the last restart."""
        raw = await self._store.async_load()
        if raw:
            self._data.update(raw)
        for key in ("samples", "heating"):
            self._data.setdefault(key, {})
        self._data.setdefault("backfilled", [])

    async def async_save(self) -> None:
        """Write now (used on shutdown)."""
        await self._store.async_save(self._data)

    def _schedule_save(self) -> None:
        self._store.async_delay_save(lambda: self._data, SAVE_DELAY)

    def keep_only(self, zone_ids: set[str]) -> None:
        """Forget zones that no longer exist."""
        for key in ("samples", "heating"):
            for zone_id in list(self._data[key]):
                if zone_id not in zone_ids:
                    del self._data[key][zone_id]
        self._data["backfilled"] = [z for z in self._data["backfilled"] if z in zone_ids]

    # -- recording ---------------------------------------------------------

    def record(self, zone_id: str, reading: Reading, now: dt.datetime | None = None) -> None:
        """Account the time since the last call and take a sample if due."""
        now = now or dt_util.utcnow()
        days: dict[str, float] = self._data["heating"].setdefault(zone_id, {})
        days.setdefault(dt_util.as_local(now).date().isoformat(), 0.0)

        last = self._last.get(zone_id)
        if last is not None and last[1] and now > last[0]:
            self._add_heating(zone_id, last[0], now)
        self._last[zone_id] = (now, reading.heating)

        samples: list[list[Any]] = self._data["samples"].setdefault(zone_id, [])
        bucket = _bucket(now)
        if not samples or samples[-1][0] < bucket:
            samples.append(
                [bucket, _round(reading.temperature), _round(reading.target), int(reading.heating)]
            )
            cutoff = bucket - int(KEEP_SAMPLES.total_seconds())
            while samples and samples[0][0] < cutoff:
                samples.pop(0)
        elif samples[-1][0] == bucket:
            row = samples[-1]
            # Keep the latest reading, and remember any heating in the bucket.
            row[1] = _round(reading.temperature) if reading.temperature is not None else row[1]
            row[2] = _round(reading.target)
            row[3] = int(bool(row[3]) or reading.heating)
        self._schedule_save()

    def _add_heating(self, zone_id: str, start: dt.datetime, end: dt.datetime) -> None:
        """Add heating time, split at local midnight."""
        days: dict[str, float] = self._data["heating"].setdefault(zone_id, {})
        cursor = start
        while cursor < end:
            local = dt_util.as_local(cursor)
            next_midnight = dt_util.start_of_local_day(local.date() + dt.timedelta(days=1))
            chunk_end = min(end, next_midnight)
            key = local.date().isoformat()
            days[key] = days.get(key, 0.0) + (chunk_end - cursor).total_seconds()
            cursor = chunk_end
        for old in sorted(days)[:-KEEP_HEAT_DAYS]:
            del days[old]

    # -- reading -----------------------------------------------------------

    def heating_hours(self, zone_id: str, day: dt.date) -> float | None:
        """Heating hours on a day, or None if the day was not tracked."""
        seconds = self._data["heating"].get(zone_id, {}).get(day.isoformat())
        return None if seconds is None else round(seconds / 3600, 2)

    def today_hours(self, zone_id: str) -> float:
        """Heating hours so far today."""
        return self.heating_hours(zone_id, dt_util.now().date()) or 0.0

    def recent_days(self, zone_id: str, count: int = AVG_DAYS) -> dict[str, float | None]:
        """The last ``count`` completed days, oldest first."""
        today = dt_util.now().date()
        result: dict[str, float | None] = {}
        for back in range(count, 0, -1):
            day = today - dt.timedelta(days=back)
            result[day.isoformat()] = self.heating_hours(zone_id, day)
        return result

    def average_hours(self, zone_id: str, count: int = AVG_DAYS) -> float | None:
        """Mean heating hours per day over the last completed days.

        Only days that were actually tracked count, so a zone set up three
        days ago averages over three days, not seven. Before the first
        complete day there is no average.
        """
        tracked = [h for h in self.recent_days(zone_id, count).values() if h is not None]
        if not tracked:
            return None
        return round(sum(tracked) / len(tracked), 1)

    def samples(self, zone_id: str, since: dt.datetime) -> list[list[Any]]:
        """Samples newer than ``since``, oldest first."""
        cutoff = since.timestamp()
        return [row for row in self._data["samples"].get(zone_id, []) if row[0] >= cutoff]

    # -- backfill ------------------------------------------------------------

    def day_seconds(self, zone_id: str, day: dt.date) -> float:
        """Raw heating seconds recorded for a day (0 if none)."""
        return float(self._data["heating"].get(zone_id, {}).get(day.isoformat(), 0.0))

    async def async_backfill(
        self,
        zone_id: str,
        entity_id: str | None,
        heating_sources: list[str],
        until: dt.datetime,
        today_at_start: float = 0.0,
    ) -> None:
        """Fill a zone's history from the recorder, once per backfill version.

        * Temperatures and targets come from the zone's own climate entity.
        * Heating comes from the zone's heating sources: each thermostat's
          ``hvac_action``, or the heating binary sensor beside it (TadoLocal),
          and the linked devices. Only if none of them has any history does
          the zone's own ``hvac_action`` stand in.

        Everything before ``until`` (when live tracking started) is
        recomputed and replaces what was stored; heating tracked live since
        then (``today`` minus ``today_at_start``) is kept on top.
        """
        done: dict[str, int] = self._data.setdefault("backfill_version", {})
        if done.get(zone_id, 1 if zone_id in self._data["backfilled"] else 0) >= BACKFILL_VERSION:
            return
        if not entity_id or "recorder" not in self.hass.config.components:
            done[zone_id] = BACKFILL_VERSION
            return

        from homeassistant.components.recorder import (  # noqa: PLC0415
            get_instance,
            history,
        )

        start = dt_util.as_utc(
            dt_util.start_of_local_day(dt_util.as_local(until).date() - dt.timedelta(days=AVG_DAYS))
        )
        wanted = list(dict.fromkeys([entity_id, *heating_sources]))
        try:
            result = await get_instance(self.hass).async_add_executor_job(
                history.get_significant_states,
                self.hass,
                start,
                until,
                wanted,
                None,
                True,  # include the state in force at the start
                False,  # every change, not only significant ones
            )
        except Exception:  # noqa: BLE001 - history is a nicety, never fatal
            _LOGGER.warning("Could not read recorder history for %s", entity_id, exc_info=True)
            return

        def rows_of(eid: str) -> list[State]:
            return [s for s in result.get(eid, []) if isinstance(s, State)]

        climate_spans = _spans(rows_of(entity_id), start, until)
        source_spans = [(eid, _spans(rows_of(eid), start, until)) for eid in heating_sources]
        source_spans = [(eid, spans) for eid, spans in source_spans if spans]
        if source_spans:
            heating = _union(
                (b, e) for eid, spans in source_spans for b, e, st in spans if _is_heating(eid, st)
            )
            covered_from = min(spans[0][0] for _eid, spans in source_spans)
        else:
            heating = _union(
                (b, e) for b, e, st in climate_spans if _is_heating(entity_id, st)
            )
            covered_from = climate_spans[0][0] if climate_spans else None

        if covered_from is not None:
            self._replace_heating(zone_id, heating, covered_from, until, today_at_start)
        self._fill_samples(zone_id, climate_spans, heating, covered_from, until)
        done[zone_id] = BACKFILL_VERSION
        self._schedule_save()

    def _replace_heating(
        self,
        zone_id: str,
        heating: list[tuple[dt.datetime, dt.datetime]],
        covered_from: dt.datetime,
        until: dt.datetime,
        today_at_start: float,
    ) -> None:
        """Recompute the covered days from ``heating``, keeping live time."""
        days: dict[str, float] = self._data["heating"].setdefault(zone_id, {})
        today = dt_util.as_local(until).date()
        live_today = max(0.0, days.get(today.isoformat(), 0.0) - today_at_start)
        day = dt_util.as_local(covered_from).date()
        while day <= today:
            days[day.isoformat()] = 0.0
            day += dt.timedelta(days=1)
        for begin, end in heating:
            self._add_heating(zone_id, begin, end)
        days[today.isoformat()] = days.get(today.isoformat(), 0.0) + live_today

    def _fill_samples(
        self,
        zone_id: str,
        climate_spans: list[tuple[dt.datetime, dt.datetime, State]],
        heating: list[tuple[dt.datetime, dt.datetime]],
        covered_from: dt.datetime | None,
        until: dt.datetime,
    ) -> None:
        """Add missing five-minute samples; correct heating on earlier ones."""
        samples: list[list[Any]] = self._data["samples"].setdefault(zone_id, [])
        by_bucket = {row[0]: row for row in samples}
        cutoff = _bucket(until - KEEP_SAMPLES)

        def heated(moment: dt.datetime) -> int:
            return int(any(b <= moment < e for b, e in heating))

        pointer = 0
        for bucket in range(cutoff, int(until.timestamp()), SAMPLE_SECONDS):
            moment = dt.datetime.fromtimestamp(bucket, dt.UTC)
            row = by_bucket.get(bucket)
            if row is not None:
                if covered_from is not None and moment >= covered_from:
                    row[3] = heated(moment)
                continue
            if not climate_spans:
                continue
            while pointer + 1 < len(climate_spans) and climate_spans[pointer][1] <= moment:
                pointer += 1
            begin, end, state = climate_spans[pointer]
            if not begin <= moment < end:
                continue
            target = None if state.state == "off" else state.attributes.get("temperature")
            new = [
                bucket,
                _round(state.attributes.get("current_temperature")),
                _round(target),
                heated(moment),
            ]
            samples.append(new)
            by_bucket[bucket] = new
        samples.sort(key=lambda row: row[0])


#: Bumped when the backfill learns something new, so it runs once more.
#: 2: heating from the thermostats' own sources (TadoLocal's heating sensor).
BACKFILL_VERSION = 2


def _spans(
    rows: list[State], start: dt.datetime, until: dt.datetime
) -> list[tuple[dt.datetime, dt.datetime, State]]:
    """Turn a state history into (from, to, state) spans within the window."""
    spans: list[tuple[dt.datetime, dt.datetime, State]] = []
    for index, state in enumerate(rows):
        begin = max(state.last_updated, start)
        end = rows[index + 1].last_updated if index + 1 < len(rows) else until
        end = min(end, until)
        if end > begin:
            spans.append((begin, end, state))
    return spans


def _is_heating(entity_id: str, state: State) -> bool:
    """Heating per source kind: climate by hvac_action, anything else by on."""
    if entity_id.startswith("climate."):
        return state.attributes.get("hvac_action") == HVACAction.HEATING
    return state.state == "on"


def _union(
    intervals: Any,
) -> list[tuple[dt.datetime, dt.datetime]]:
    """Merge overlapping intervals (two valves heating at once count once)."""
    merged: list[tuple[dt.datetime, dt.datetime]] = []
    for begin, end in sorted(intervals):
        if merged and begin <= merged[-1][1]:
            merged[-1] = (merged[-1][0], max(merged[-1][1], end))
        else:
            merged.append((begin, end))
    return merged
