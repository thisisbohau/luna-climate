"""History backfill from the recorder on a zone's first run."""

from __future__ import annotations

import datetime as dt

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_time_changed,
)
from pytest_homeassistant_custom_component.components.recorder.common import (
    async_wait_recording_done,
)

from custom_components.luna_climate.const import DOMAIN


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(recorder_mock, enable_custom_integrations):
    """Set up the recorder before Home Assistant itself, as it requires."""
    return


def vienna(day: int, hhmm: str) -> dt.datetime:
    hour, minute = (int(x) for x in hhmm.split(":"))
    return dt.datetime(2026, 9, day, hour, minute, tzinfo=dt_util.get_time_zone("Europe/Vienna"))


async def test_backfill_from_recorder(hass: HomeAssistant, freezer) -> None:
    """A zone that already has recorder history starts with a filled chart and average."""
    await hass.config.async_set_time_zone("Europe/Vienna")
    entry = MockConfigEntry(
        domain=DOMAIN,
        minor_version=4,
        options={
            "zones": [
                {"zone_id": "k", "name": "Kitchen", "thermostats": ["climate.valve"],
                 "temp_sensors": [], "linked_devices": []}
            ],
            "presence_entities": [],
        },
    )
    entry.add_to_hass(hass)
    er.async_get(hass).async_get_or_create(
        "climate", DOMAIN, "luna_k_climate", config_entry=entry, suggested_object_id="luna_kitchen"
    )

    # What the zone's climate entity recorded before this version existed:
    # yesterday it heated 06:00-08:00, today 06:00-07:30.
    timeline = [
        (vienna(22, "05:00"), 18.0, 18.0, "idle"),
        (vienna(22, "06:00"), 18.5, 21.0, "heating"),
        (vienna(22, "08:00"), 21.0, 21.0, "idle"),
        (vienna(23, "06:00"), 18.2, 21.0, "heating"),
        (vienna(23, "07:30"), 20.8, 21.0, "idle"),
    ]
    for moment, current, target, action in timeline:
        freezer.move_to(moment)
        hass.states.async_set(
            "climate.luna_kitchen",
            "heat",
            {"current_temperature": current, "temperature": target, "hvac_action": action},
        )
        await hass.async_block_till_done()
    await async_wait_recording_done(hass)

    freezer.move_to(vienna(23, "12:00"))
    hass.states.async_set("climate.valve", "heat", {"temperature": 21, "current_temperature": 21.0})
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done(wait_background_tasks=True)
    async_fire_time_changed(hass, dt_util.utcnow() + dt.timedelta(minutes=1))
    await hass.async_block_till_done()

    history = entry.runtime_data.engine.history
    assert history.heating_hours("k", vienna(22, "00:00").date()) == pytest.approx(2.0)
    assert history.today_hours("k") == pytest.approx(1.5)
    assert history.average_hours("k") == pytest.approx(2.0)

    sensor = hass.states.get("sensor.luna_kitchen_heating_today")
    assert float(sensor.state) == pytest.approx(1.5, abs=0.05)
    assert sensor.attributes["luna_average_hours"] == pytest.approx(2.0)

    samples = {row[0]: row[1:] for row in history.samples("k", vienna(23, "00:00"))}
    assert samples[int(vienna(23, "06:30").timestamp())] == [18.2, 21.0, 1]
    assert samples[int(vienna(23, "09:00").timestamp())] == [20.8, 21.0, 0]
    # Live samples continue after the backfilled ones.
    assert max(samples) >= int(vienna(23, "12:00").timestamp())

    # Only once: a reload does not count the same hours again.
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done(wait_background_tasks=True)
    history = entry.runtime_data.engine.history
    assert history.heating_hours("k", vienna(22, "00:00").date()) == pytest.approx(2.0)
