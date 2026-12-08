"""Sensors: each zone's scheduled value, boost expiry, heating time and
health, and the global day type (workday or free day) that decides which schedule
runs."""

from __future__ import annotations

import datetime as dt
from typing import Any

from homeassistant.components.sensor import (
    SensorDeviceClass,
    SensorEntity,
    SensorStateClass,
)
from homeassistant.const import UnitOfTime
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.util import dt as dt_util

from .const import (
    HEALTH_STATES,
    SET_OVERSHOOT,
    SET_REACH_TIMEOUT,
    VALUE_MAX,
    VALUE_OFF,
)
from .engine import LunaEngine, ZoneConfig
from .entity import LunaGlobalEntity, LunaZoneEntity
from .schedule import DAY_TYPES


async def async_setup_entry(
    hass: HomeAssistant,
    entry: Any,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the sensors."""
    engine: LunaEngine = entry.runtime_data.engine
    entities: list[SensorEntity] = [LunaDayType(engine)]
    for zone in engine.zones.values():
        entities.append(LunaScheduledTemp(engine, zone))
        entities.append(LunaBoostEndsAt(engine, zone))
        entities.append(LunaHeatingToday(engine, zone))
        entities.append(LunaHealth(engine, zone))
    async_add_entities(entities)


class LunaScheduledTemp(LunaZoneEntity, SensorEntity):
    """What the schedule alone says, ignoring away, boost and manual."""

    _attr_translation_key = "scheduled_temp"
    _attr_icon = "mdi:calendar-clock"

    def __init__(self, engine: LunaEngine, zone: ZoneConfig) -> None:
        """Set up the sensor."""
        super().__init__(engine, zone, "scheduled_temp")

    @property
    def native_value(self) -> str | float | None:
        """The current block's value."""
        block = self.engine.active_block(self.zone.zone_id)
        if block is None:
            return None
        return block.value

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Block boundaries, so automations need not parse the schedule."""
        block = self.engine.active_block(self.zone.zone_id)
        if block is None:
            return {"luna_block_start": None, "luna_block_end": None}
        return {
            "luna_day_type": block.day_type,
            "luna_block_start": block.start.isoformat(),
            "luna_block_end": block.end.isoformat() if block.end else None,
            "luna_is_off": block.value == VALUE_OFF,
            "luna_is_max": block.value == VALUE_MAX,
        }


class LunaBoostEndsAt(LunaZoneEntity, SensorEntity):
    """When the running boost expires."""

    _attr_translation_key = "boost_ends_at"
    _attr_icon = "mdi:timer-outline"
    _attr_device_class = SensorDeviceClass.TIMESTAMP

    def __init__(self, engine: LunaEngine, zone: ZoneConfig) -> None:
        """Set up the sensor."""
        super().__init__(engine, zone, "boost_ends_at")

    @property
    def native_value(self) -> dt.datetime | None:
        """Boost expiry, or ``None`` when no boost is running."""
        return self.engine.boost_ends_at(self.zone.zone_id)


class LunaDayType(LunaGlobalEntity, SensorEntity):
    """Whether today runs the workday or the free-day schedule."""

    _attr_translation_key = "day_type"
    _attr_icon = "mdi:calendar-week"
    _attr_device_class = SensorDeviceClass.ENUM
    _attr_options = list(DAY_TYPES)

    def __init__(self, engine: LunaEngine) -> None:
        """Set up the sensor."""
        super().__init__(engine, "day_type")

    @property
    def native_value(self) -> str:
        """Today's day type."""
        return self.engine.day_type(dt_util.now().date())

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Tomorrow's type, and where the answer came from."""
        types = self.engine.day_types()
        return {
            "luna_yesterday": types["yesterday"],
            "luna_tomorrow": types["tomorrow"],
            "luna_from_entity": types["from_entity"],
            "luna_workday_entity": self.engine.workday_entity,
            "luna_workday_offset": self.engine.workday_offset,
        }



class LunaHeatingToday(LunaZoneEntity, SensorEntity):
    """How long the zone has heated today, with the recent daily average.

    Resets at local midnight. ``luna_average_hours`` is the mean over the
    last seven completed days that were tracked.
    """

    _attr_translation_key = "heating_today"
    _attr_icon = "mdi:fire-circle"
    _attr_device_class = SensorDeviceClass.DURATION
    _attr_native_unit_of_measurement = UnitOfTime.HOURS
    _attr_state_class = SensorStateClass.TOTAL_INCREASING
    _attr_suggested_display_precision = 1

    def __init__(self, engine: LunaEngine, zone: ZoneConfig) -> None:
        """Set up the sensor."""
        super().__init__(engine, zone, "heating_today")

    @property
    def native_value(self) -> float:
        """Hours heated so far today."""
        return self.engine.history.today_hours(self.zone.zone_id)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """The 7-day average and the days it is made of."""
        history = self.engine.history
        return {
            "luna_average_hours": history.average_hours(self.zone.zone_id),
            "luna_days": history.recent_days(self.zone.zone_id),
        }


class LunaHealth(LunaZoneEntity, SensorEntity):
    """Whether the zone does what it is told.

    ``ok``, ``not_reaching`` (still below the target after the zone's reach
    timeout), ``overshoot`` (above the target by more than the zone's
    threshold), ``unresponsive`` (a thermostat ignores its setpoint) or
    ``unknown`` (no temperature reading). Monitoring pauses while the zone
    is off, paused, recovering from an open window or running ``max``; the
    attributes say why. Raising the alarm is left to automations.
    """

    _attr_translation_key = "health"
    _attr_icon = "mdi:heart-pulse"
    _attr_device_class = SensorDeviceClass.ENUM
    _attr_options = list(HEALTH_STATES)

    def __init__(self, engine: LunaEngine, zone: ZoneConfig) -> None:
        """Set up the sensor."""
        super().__init__(engine, zone, "health")

    @property
    def native_value(self) -> str:
        """The zone's health state."""
        return self.engine.health(self.zone.zone_id)["state"]

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """The numbers behind the verdict, and the thresholds in use."""
        health = self.engine.health(self.zone.zone_id)
        attrs = {f"luna_{key}": value for key, value in health.items() if key != "state"}
        attrs["luna_reach_timeout"] = self.store.setting(self.zone.zone_id, SET_REACH_TIMEOUT)
        attrs["luna_overshoot_threshold"] = self.store.setting(self.zone.zone_id, SET_OVERSHOOT)
        attrs["luna_unresponsive"] = [
            entity_id
            for entity_id in self.zone.thermostats
            if entity_id in self.engine.unresponsive
        ]
        return attrs
