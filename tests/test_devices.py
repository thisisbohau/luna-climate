"""Battery and humidity discovery through the device registry."""

from __future__ import annotations

import datetime as dt

from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_time_changed,
)

from custom_components.luna_climate.const import DOMAIN


def _device(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    name: str,
    via: dr.DeviceEntry | None = None,
) -> dr.DeviceEntry:
    registry = dr.async_get(hass)
    kwargs = {"via_device": next(iter(via.identifiers))} if via else {}
    return registry.async_get_or_create(
        config_entry_id=entry.entry_id,
        identifiers={(entry.domain, name)},
        name=name,
        **kwargs,
    )


def _entity(hass, entry, device, domain, key, device_class, state, unit=None):
    reg = er.async_get(hass)
    ent = reg.async_get_or_create(
        domain, entry.domain, key, device_id=device.id, config_entry=entry,
        original_device_class=device_class,
    )
    attrs = {"device_class": device_class} if device_class else {}
    if unit:
        attrs["unit_of_measurement"] = unit
    hass.states.async_set(ent.entity_id, state, attrs)
    return ent.entity_id


async def _setup_luna(hass: HomeAssistant, zone: dict) -> MockConfigEntry:
    entry = MockConfigEntry(
        domain=DOMAIN,
        minor_version=3,
        options={"zones": [zone], "presence_entities": []},
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def test_battery_comes_from_devices_linked_to_the_zone(hass: HomeAssistant) -> None:
    """TadoLocal's shape: the zone's climate entity sits on a zone device,
    the valves and the wireless sensor are separate devices connected via
    it, and they carry the batteries. All of them count, nothing else does.
    """
    tado = MockConfigEntry(domain="tado_local", title="Tado")
    tado.add_to_hass(hass)
    zone_dev = _device(hass, tado, "zone 1")
    climate = er.async_get(hass).async_get_or_create(
        "climate", "tado_local", "zone1", device_id=zone_dev.id, config_entry=tado
    )
    hass.states.async_set(climate.entity_id, "heat", {"temperature": 20, "current_temperature": 20.5})

    valve_a = _device(hass, tado, "VA123", via=zone_dev)
    valve_b = _device(hass, tado, "VA456", via=zone_dev)
    sensor = _device(hass, tado, "SU789", via=zone_dev)
    flag_a = _entity(hass, tado, valve_a, "binary_sensor", "ba", "battery", "off")
    flag_b = _entity(hass, tado, valve_b, "binary_sensor", "bb", "battery", "off")
    flag_s = _entity(hass, tado, sensor, "binary_sensor", "bs", "battery", "off")
    # Not a battery, on a linked device: ignored.
    _entity(hass, tado, valve_a, "sensor", "serial", None, "VA123")

    # Another Tado zone's valve: must not leak into this zone.
    other_zone = _device(hass, tado, "zone 2")
    other_valve = _device(hass, tado, "VA999", via=other_zone)
    _entity(hass, tado, other_valve, "binary_sensor", "bo", "battery", "on")

    # An Aqara sensor with a percentage, used as the zone's thermometer.
    aqara = MockConfigEntry(domain="aqara", title="Aqara")
    aqara.add_to_hass(hass)
    aqara_dev = _device(hass, aqara, "living sensor")
    temp = _entity(hass, aqara, aqara_dev, "sensor", "t", "temperature", "21.0", "°C")
    pct = _entity(hass, aqara, aqara_dev, "sensor", "b", "battery", "87", "%")

    await _setup_luna(
        hass,
        {
            "zone_id": "wz",
            "name": "Wohnzimmer",
            "thermostats": [climate.entity_id],
            "temp_sensors": [temp],
            "linked_devices": [],
        },
    )

    status = "binary_sensor.luna_wohnzimmer_battery"
    state = hass.states.get(status)
    assert state.state == "off"  # all good
    found = {b["entity_id"] for b in state.attributes["luna_batteries"]}
    assert found == {flag_a, flag_b, flag_s, pct}
    assert state.attributes["luna_low_count"] == 0
    names = {b["device"] for b in state.attributes["luna_batteries"]}
    assert names == {"VA123", "VA456", "SU789", "living sensor"}
    assert hass.states.get("climate.luna_wohnzimmer").attributes["luna_battery_low"] is False

    # One valve reports low: the zone goes low right away.
    hass.states.async_set(flag_b, "on", {"device_class": "battery"})
    await hass.async_block_till_done()
    state = hass.states.get(status)
    assert state.state == "on"
    assert state.attributes["luna_low_count"] == 1
    assert hass.states.get("climate.luna_wohnzimmer").attributes["luna_battery_low"] is True

    # A percentage below the threshold counts as low too.
    hass.states.async_set(flag_b, "off", {"device_class": "battery"})
    hass.states.async_set(pct, "4", {"device_class": "battery", "unit_of_measurement": "%"})
    await hass.async_block_till_done()
    assert hass.states.get(status).state == "on"
    hass.states.async_set(pct, "60", {"device_class": "battery", "unit_of_measurement": "%"})
    await hass.async_block_till_done()
    assert hass.states.get(status).state == "off"


async def test_devices_registered_later_are_found(hass: HomeAssistant, freezer) -> None:
    """TadoLocal may finish loading after Luna: the next tick picks it up."""
    tado = MockConfigEntry(domain="tado_local", title="Tado")
    tado.add_to_hass(hass)
    zone_dev = _device(hass, tado, "zone 1")
    climate = er.async_get(hass).async_get_or_create(
        "climate", "tado_local", "zone1", device_id=zone_dev.id, config_entry=tado
    )
    hass.states.async_set(climate.entity_id, "heat", {"temperature": 20, "current_temperature": 20.5})
    await _setup_luna(
        hass,
        {"zone_id": "k", "name": "Kitchen", "thermostats": [climate.entity_id],
         "temp_sensors": [], "linked_devices": []},
    )
    status = "binary_sensor.luna_kitchen_battery"
    assert hass.states.get(status).attributes["luna_battery_count"] == 0

    valve = _device(hass, tado, "VA1", via=zone_dev)
    flag = _entity(hass, tado, valve, "binary_sensor", "b1", "battery", "on")
    async_fire_time_changed(hass, dt_util.utcnow() + dt.timedelta(minutes=1, seconds=1))
    await hass.async_block_till_done()
    state = hass.states.get(status)
    assert state.attributes["luna_battery_count"] == 1
    assert state.state == "on"

    # And from then on its changes arrive immediately.
    hass.states.async_set(flag, "off", {"device_class": "battery"})
    await hass.async_block_till_done()
    assert hass.states.get(status).state == "off"


async def test_humidity_comes_from_the_zone_devices(hass: HomeAssistant) -> None:
    """A zone finds its temperature sensor's humidity without extra config."""
    aqara = MockConfigEntry(domain="aqara", title="Aqara")
    aqara.add_to_hass(hass)
    dev = _device(hass, aqara, "bath sensor")
    temp = _entity(hass, aqara, dev, "sensor", "t", "temperature", "21.0", "°C")
    hum = _entity(hass, aqara, dev, "sensor", "h", "humidity", "63", "%")
    hass.states.async_set("climate.valve", "heat", {"temperature": 20, "current_temperature": 20.5})

    await _setup_luna(
        hass,
        {"zone_id": "bath", "name": "Bath", "thermostats": ["climate.valve"],
         "temp_sensors": [temp], "linked_devices": []},
    )
    assert hass.states.get("climate.luna_bath").attributes["current_humidity"] == 63
    hass.states.async_set(hum, "58", {"device_class": "humidity", "unit_of_measurement": "%"})
    await hass.async_block_till_done()
    assert hass.states.get("climate.luna_bath").attributes["current_humidity"] == 58


async def test_humidity_falls_back_to_the_thermostat(hass: HomeAssistant) -> None:
    """With no humidity sensor anywhere, the thermostat's own reading is used."""
    hass.states.async_set(
        "climate.valve", "heat", {"temperature": 20, "current_temperature": 20.5, "current_humidity": 48}
    )
    await _setup_luna(
        hass,
        {"zone_id": "k", "name": "Kitchen", "thermostats": ["climate.valve"],
         "temp_sensors": [], "linked_devices": []},
    )
    state = hass.states.get("climate.luna_kitchen")
    assert state.attributes["current_humidity"] == 48
    assert state.attributes["current_temperature"] == 20.5
    # No batteries known: all good, and nothing listed.
    battery = hass.states.get("binary_sensor.luna_kitchen_battery")
    assert battery.state == "off"
    assert battery.attributes["luna_batteries"] == []


async def test_heating_from_the_sensor_beside_the_thermostat(hass: HomeAssistant) -> None:
    """TadoLocal's climate entity has no hvac_action; its zone device carries
    a 'heating' binary sensor instead. Luna reads that."""
    tado = MockConfigEntry(domain="tado_local", title="Tado")
    tado.add_to_hass(hass)
    zone_dev = _device(hass, tado, "zone 1")
    reg = er.async_get(hass)
    climate = reg.async_get_or_create("climate", "tado_local", "zone1", device_id=zone_dev.id, config_entry=tado)
    hass.states.async_set(climate.entity_id, "heat", {"temperature": 21, "current_temperature": 19.5})
    heating = reg.async_get_or_create(
        "binary_sensor", "tado_local", "tado_local_heating_1", device_id=zone_dev.id,
        config_entry=tado, translation_key="heating_active",
    ).entity_id
    cooling = reg.async_get_or_create(
        "binary_sensor", "tado_local", "tado_local_cooling_1", device_id=zone_dev.id,
        config_entry=tado, translation_key="cooling_active",
    ).entity_id
    hass.states.async_set(heating, "off")
    hass.states.async_set(cooling, "on")  # never mistaken for heating

    await _setup_luna(
        hass,
        {"zone_id": "wz", "name": "Wohnzimmer", "thermostats": [climate.entity_id],
         "temp_sensors": [], "linked_devices": []},
    )
    zone = "climate.luna_wohnzimmer"
    await hass.services.async_call("luna_climate", "set_target", {"entity_id": zone, "value": 21}, blocking=True)
    await hass.async_block_till_done()
    assert hass.states.get(zone).attributes["hvac_action"] == "idle"

    hass.states.async_set(heating, "on")
    await hass.async_block_till_done()
    assert hass.states.get(zone).attributes["hvac_action"] == "heating"

    hass.states.async_set(heating, "off")
    await hass.async_block_till_done()
    assert hass.states.get(zone).attributes["hvac_action"] == "idle"


async def test_tado_limits_and_ignored_commands(hass: HomeAssistant, freezer) -> None:
    """A Tado climate entity declares no limits: Luna clamps to Tado's real
    5-25 °C, and flags a thermostat that does not take its target."""
    from pytest_homeassistant_custom_component.common import async_mock_service

    tado = MockConfigEntry(domain="tado_local", title="Tado")
    tado.add_to_hass(hass)
    zone_dev = _device(hass, tado, "zone 1")
    climate = er.async_get(hass).async_get_or_create(
        "climate", "tado_local", "zone1", device_id=zone_dev.id, config_entry=tado
    ).entity_id
    # Home Assistant's defaults, as TadoLocal leaves them.
    hass.states.async_set(climate, "heat", {"temperature": 20, "current_temperature": 20, "min_temp": 7, "max_temp": 35})
    await _setup_luna(
        hass,
        {"zone_id": "wz", "name": "Wohnzimmer", "thermostats": [climate], "temp_sensors": [], "linked_devices": []},
    )
    # After setup: Luna loads the climate integration, whose services would
    # replace mocks registered earlier. These stand in for TadoLocal's valve,
    # which never shows the new target.
    calls = async_mock_service(hass, "climate", "set_temperature")
    async_mock_service(hass, "climate", "set_hvac_mode")
    zone = "climate.luna_wohnzimmer"
    await hass.services.async_call("luna_climate", "set_target", {"entity_id": zone, "value": "max"}, blocking=True)
    await hass.async_block_till_done()
    assert calls[-1].data["temperature"] == 25.0  # not 27

    def tick(minutes: float) -> None:
        freezer.tick(dt.timedelta(minutes=minutes))
        async_fire_time_changed(hass, dt_util.utcnow())

    # The valve never shows 25: after a few minutes it is flagged...
    sent_before = len(calls)
    for _ in range(4):
        tick(1)
        await hass.async_block_till_done()
    assert hass.states.get(zone).attributes["luna_unresponsive"] == {climate: 25.0}
    # ...and from then on is re-sent every ten minutes, not every minute.
    sent_flagged = len(calls)
    assert sent_flagged - sent_before <= 4
    for _ in range(5):
        tick(1)
        await hass.async_block_till_done()
    assert len(calls) == sent_flagged
    tick(6)
    await hass.async_block_till_done()
    assert len(calls) == sent_flagged + 1

    # Once it shows the target, the flag clears.
    hass.states.async_set(climate, "heat", {"temperature": 25, "current_temperature": 20, "min_temp": 7, "max_temp": 35})
    tick(1)
    await hass.async_block_till_done()
    assert hass.states.get(zone).attributes["luna_unresponsive"] == {}


async def test_boost_from_a_room_already_warm(hass: HomeAssistant) -> None:
    """A room already above its target boosts from the room temperature, so
    the thermostat actually heats (clamped to what Tado accepts)."""
    from pytest_homeassistant_custom_component.common import async_mock_service

    tado = MockConfigEntry(domain="tado_local", title="Tado")
    tado.add_to_hass(hass)
    zone_dev = _device(hass, tado, "zone 1")
    climate = er.async_get(hass).async_get_or_create(
        "climate", "tado_local", "zone1", device_id=zone_dev.id, config_entry=tado
    ).entity_id
    hass.states.async_set(climate, "heat", {"temperature": 22, "current_temperature": 22.2})
    await _setup_luna(
        hass,
        {"zone_id": "sz", "name": "Schlafzimmer", "thermostats": [climate], "temp_sensors": [], "linked_devices": []},
    )
    calls = async_mock_service(hass, "climate", "set_temperature")
    async_mock_service(hass, "climate", "set_hvac_mode")
    zone = "climate.luna_schlafzimmer"
    await hass.services.async_call("luna_climate", "set_target", {"entity_id": zone, "value": 21}, blocking=True)
    await hass.async_block_till_done()

    # Target 21, room 22.2: +2 on the room, not on the target.
    await hass.services.async_call("luna_climate", "boost", {"entity_id": zone, "duration": 30}, blocking=True)
    await hass.async_block_till_done()
    assert hass.states.get(zone).attributes["luna_value"] == 24.0
    assert calls[-1].data["temperature"] == 24.0

    # Room at 24.4: 26.5 becomes Tado's 25.
    hass.states.async_set(climate, "heat", {"temperature": 24, "current_temperature": 24.4})
    await hass.services.async_call("luna_climate", "boost", {"entity_id": zone, "duration": 30}, blocking=True)
    await hass.async_block_till_done()
    assert calls[-1].data["temperature"] == 25.0
