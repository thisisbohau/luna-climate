"""End-to-end tests for the heating pause, open-window damping and the
zone health -- in the same test house as ``test_integration.py``.

Wohnzimmer's workday schedule: 06:00 21, 08:30 off, 17:00 21.5, 22:30 18.
"""

from __future__ import annotations

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError

from .test_integration import (  # noqa: F401 - house is a fixture
    BAD,
    TRV,
    WZ,
    attr,
    call,
    goto,
    house,
    set_temp,
    trv,
)

PAUSE = "select.luna_wohnzimmer_heating_pause"
HEALTH = "sensor.luna_wohnzimmer_health"
WINDOW = "binary_sensor.luna_wohnzimmer_window_open_detected"


async def select(hass: HomeAssistant, entity_id: str, option: str) -> None:
    await call(hass, "select_option", {"entity_id": entity_id, "option": option}, domain="select")


# -- heating pause ------------------------------------------------------------


async def test_pause_for_30_minutes(hass: HomeAssistant, house, freezer) -> None:
    """Too warm: heating off for half an hour, then back to the schedule."""
    await goto(hass, freezer, "17:05")
    assert trv(hass) == ("heat", 21.5)
    assert hass.states.get(PAUSE).state == "off"

    await select(hass, PAUSE, "30")
    assert trv(hass)[0] == "off"
    assert hass.states.get(WZ).state == "off"
    assert attr(hass, WZ, "luna_source") == "pause"
    assert attr(hass, WZ, "luna_pause_active") is True
    assert hass.states.get(PAUSE).state == "30"

    await goto(hass, freezer, "17:34")
    assert trv(hass)[0] == "off"
    await goto(hass, freezer, "17:36")
    assert trv(hass) == ("heat", 21.5)
    assert hass.states.get(PAUSE).state == "off"
    assert attr(hass, WZ, "luna_pause_active") is False


async def test_pause_until_the_next_block(hass: HomeAssistant, house, freezer) -> None:
    """The pause ends when the next block starts -- and that block applies."""
    await goto(hass, freezer, "17:05")
    await select(hass, PAUSE, "next_block")
    assert trv(hass)[0] == "off"
    assert attr(hass, WZ, "luna_pause_kind") == "next_block"
    assert attr(hass, WZ, "luna_pause_ends_at").startswith("2026-09-23T20:30")  # 22:30 local

    await goto(hass, freezer, "22:29")
    assert trv(hass)[0] == "off"
    await goto(hass, freezer, "22:30")
    assert trv(hass) == ("heat", 18.0)


async def test_pause_can_be_ended_and_interacts_with_boost(hass: HomeAssistant, house, freezer) -> None:
    """Ending a pause resumes at once; boost and pause replace each other."""
    await goto(hass, freezer, "17:05")
    await select(hass, PAUSE, "60")
    await select(hass, PAUSE, "off")
    assert trv(hass) == ("heat", 21.5)

    await call(hass, "pause", {"entity_id": WZ, "duration": 45})
    assert attr(hass, WZ, "luna_pause_kind") == "custom"
    assert hass.states.get(PAUSE).state == "unknown"
    await call(hass, "boost", {"entity_id": WZ, "duration": 30, "temperature": 24})
    assert attr(hass, WZ, "luna_source") == "boost"
    assert attr(hass, WZ, "luna_pause_active") is False

    await call(hass, "pause", {"entity_id": WZ, "duration": 30})
    assert attr(hass, WZ, "luna_source") == "pause"
    assert attr(hass, WZ, "luna_boost_active") is False

    await call(hass, "cancel_pause", {"entity_id": WZ})
    assert trv(hass) == ("heat", 21.5)

    # Turning the zone on from the climate card also ends a pause.
    await call(hass, "pause", {"entity_id": WZ, "duration": 30})
    await call(hass, "turn_on", {"entity_id": WZ}, domain="climate")
    assert trv(hass) == ("heat", 21.5)


async def test_pause_survives_a_restart(hass: HomeAssistant, house, freezer) -> None:
    await goto(hass, freezer, "17:05")
    await select(hass, PAUSE, "60")
    assert await hass.config_entries.async_reload(house.entry_id)
    await hass.async_block_till_done()
    await goto(hass, freezer, "17:10")
    assert trv(hass)[0] == "off"
    assert hass.states.get(PAUSE).state == "60"
    await goto(hass, freezer, "18:06")
    assert trv(hass) == ("heat", 21.5)


async def test_pause_until_next_block_needs_a_schedule(hass: HomeAssistant, house, freezer) -> None:
    await call(hass, "set_schedule", {"entity_id": BAD, "workday": [], "free": []})
    with pytest.raises(ServiceValidationError):
        await call(hass, "pause", {"entity_id": BAD})
    with pytest.raises(HomeAssistantError):
        await select(hass, "select.luna_bad_heating_pause", "next_block")
    # A duration works without a schedule.
    await call(hass, "pause", {"entity_id": BAD, "duration": 30})
    assert attr(hass, BAD, "luna_pause_active") is True


# -- open-window damping ----------------------------------------------------


async def test_open_window_holds_then_ramps(hass: HomeAssistant, house, freezer) -> None:
    """A sharp drop turns heating off; afterwards the setpoint climbs gently."""
    await goto(hass, freezer, "17:00")
    await set_temp(hass, "sensor.wz_temp", 21.5)
    await goto(hass, freezer, "17:05")
    assert trv(hass) == ("heat", 21.5)

    # Window open.
    await goto(hass, freezer, "17:07")
    await set_temp(hass, "sensor.wz_temp", 20.8)
    assert trv(hass) == ("heat", 21.5)
    await goto(hass, freezer, "17:09")
    await set_temp(hass, "sensor.wz_temp", 20.2)
    assert trv(hass)[0] == "off"
    assert hass.states.get(WINDOW).state == "on"
    assert attr(hass, WZ, "luna_window") == "hold"
    # The zone itself still wants 21.5; only the devices are held off.
    assert hass.states.get(WZ).attributes["temperature"] == 21.5
    assert attr(hass, WZ, "luna_effective_target") is None
    assert hass.states.get(HEALTH).attributes["luna_suspended_reason"] == "window"

    # Window closed, the room recovers a little by itself.
    await goto(hass, freezer, "17:12")
    await set_temp(hass, "sensor.wz_temp", 20.4)
    await goto(hass, freezer, "17:14")
    assert trv(hass) == ("heat", 21.0)  # 20.4 + 0.5 -> 21.0, not 21.5
    assert hass.states.get(WINDOW).state == "off"
    assert attr(hass, WZ, "luna_window") == "ramp"
    assert attr(hass, WZ, "luna_effective_target") == 21.0

    await goto(hass, freezer, "17:20")
    await set_temp(hass, "sensor.wz_temp", 20.8)
    assert trv(hass) == ("heat", 21.0)
    await goto(hass, freezer, "17:24")
    assert trv(hass) == ("heat", 21.5)
    assert attr(hass, WZ, "luna_window") is None


async def test_window_detection_can_be_turned_off(hass: HomeAssistant, house, freezer) -> None:
    await call(
        hass,
        "set_value",
        {"entity_id": "number.luna_wohnzimmer_window_detection_temperature_drop", "value": 0},
        domain="number",
    )
    await goto(hass, freezer, "17:00")
    await set_temp(hass, "sensor.wz_temp", 21.5)
    await goto(hass, freezer, "17:05")
    await set_temp(hass, "sensor.wz_temp", 19.5)
    await goto(hass, freezer, "17:06")
    assert trv(hass) == ("heat", 21.5)
    assert hass.states.get(WINDOW).state == "off"


# -- health -----------------------------------------------------------------


async def test_health_not_reaching_the_target(hass: HomeAssistant, house, freezer) -> None:
    await goto(hass, freezer, "17:00")
    await set_temp(hass, "sensor.wz_temp", 19.0)
    await goto(hass, freezer, "17:59")
    assert hass.states.get(HEALTH).state == "ok"
    await goto(hass, freezer, "18:00")
    health = hass.states.get(HEALTH)
    assert health.state == "not_reaching"
    assert health.attributes["luna_target"] == 21.5
    assert health.attributes["luna_measured"] == 19.0
    assert health.attributes["luna_deviation"] == -2.5
    assert attr(hass, WZ, "luna_health") == "not_reaching"

    await set_temp(hass, "sensor.wz_temp", 21.3)
    assert hass.states.get(HEALTH).state == "ok"


async def test_health_overshoot(hass: HomeAssistant, house, freezer) -> None:
    await goto(hass, freezer, "17:00")
    await set_temp(hass, "sensor.wz_temp", 21.5)
    await goto(hass, freezer, "17:05")
    await set_temp(hass, "sensor.wz_temp", 22.7)
    await goto(hass, freezer, "17:14")
    assert hass.states.get(HEALTH).state == "ok"
    await goto(hass, freezer, "17:16")
    assert hass.states.get(HEALTH).state == "overshoot"


async def test_health_is_suspended_while_off_or_paused(hass: HomeAssistant, house, freezer) -> None:
    await goto(hass, freezer, "17:00")
    await set_temp(hass, "sensor.wz_temp", 19.0)
    await select(hass, PAUSE, "next_block")
    await goto(hass, freezer, "19:00")
    health = hass.states.get(HEALTH)
    assert health.state == "ok"
    assert health.attributes["luna_monitoring"] == "suspended"
    assert health.attributes["luna_suspended_reason"] == "pause"
