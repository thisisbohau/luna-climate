"""Zone selects: mode (schedule or manual) and the heating pause."""

from __future__ import annotations

from typing import Any

from homeassistant.components.select import SelectEntity
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import (
    MODE_AUTO,
    PAUSE_30,
    PAUSE_60,
    PAUSE_OFF,
    PAUSE_OPTIONS,
    ZONE_MODES,
)
from .engine import LunaEngine, ZoneConfig
from .entity import LunaZoneEntity


async def async_setup_entry(
    hass: HomeAssistant,
    entry: Any,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the zone mode selects."""
    engine: LunaEngine = entry.runtime_data.engine
    entities: list[SelectEntity] = []
    for zone in engine.zones.values():
        entities.append(LunaZoneMode(engine, zone))
        entities.append(LunaZonePause(engine, zone))
    async_add_entities(entities)


class LunaZoneMode(LunaZoneEntity, SelectEntity):
    """Whether a zone follows its schedule or a fixed manual setpoint."""

    _attr_translation_key = "zone_mode"
    _attr_icon = "mdi:calendar-clock"
    _attr_options = ZONE_MODES

    def __init__(self, engine: LunaEngine, zone: ZoneConfig) -> None:
        """Set up the mode select."""
        super().__init__(engine, zone, "mode")

    @property
    def current_option(self) -> str:
        """The zone's current mode."""
        return self.zone_state.get("mode", MODE_AUTO)

    async def async_select_option(self, option: str) -> None:
        """Switch the zone between schedule and manual control."""
        self.zone_state["mode"] = option
        await self.async_persist()


class LunaZonePause(LunaZoneEntity, SelectEntity):
    """Turn the zone's heating off for a while because it is too warm.

    ``30`` / ``60`` pause for that many minutes, ``next_block`` until the
    next schedule block starts, ``off`` ends a running pause. A pause
    started through the service with another duration shows no option.
    """

    _attr_translation_key = "zone_pause"
    _attr_icon = "mdi:pause-circle-outline"
    _attr_options = PAUSE_OPTIONS

    def __init__(self, engine: LunaEngine, zone: ZoneConfig) -> None:
        """Set up the pause select."""
        super().__init__(engine, zone, "pause")

    @property
    def current_option(self) -> str | None:
        """The running pause, ``off`` without one."""
        kind = self.engine.pause_kind(self.zone.zone_id)
        if kind is None:
            return PAUSE_OFF
        return kind if kind in PAUSE_OPTIONS else None

    async def async_select_option(self, option: str) -> None:
        """Start or end a pause."""
        zone_id = self.zone.zone_id
        if option == PAUSE_OFF:
            await self.engine.async_cancel_pause(zone_id)
            return
        minutes = {PAUSE_30: 30.0, PAUSE_60: 60.0}.get(option)
        try:
            await self.engine.async_pause(zone_id, minutes)
        except ValueError as err:
            raise HomeAssistantError(str(err)) from err
