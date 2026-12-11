# Luna Climate

A Home Assistant custom integration for zone-based heating control. It owns
its own schedules, so it does not depend on any scheduling still
sitting inside the devices themselves — which matters when the vendor cloud
is blocked and those schedules can no longer be edited.

Everything it adds is prefixed `luna` so it is easy to spot among the stock
integrations: domain `luna_climate`, services `luna_climate.*`, entity
attributes `luna_*`, websocket commands `luna_climate/*`.

**Status:** heating is complete. The air conditioning half is deliberately
not implemented; `luna_climate.cool_for` is registered but raises.

## Installation

Requires Home Assistant 2026.2 or later.

**With HACS:** HACS → ⋮ → **Custom repositories** → add this repository's
URL with type **Integration** → install **Luna Climate** → restart Home
Assistant.

**By hand:** copy `custom_components/luna_climate` into your Home Assistant
`config` folder and restart.

Then **Settings → Devices & Services → Add Integration → Luna Climate**.
Zones are added afterwards under **Configure**. The dashboard cards load
automatically; reload the browser once after installing or updating.

## Zones

A zone is a room. It can hold three kinds of device, in any combination:

| Role | What it is | What Luna does with it |
|---|---|---|
| **Thermostat** | A `climate` entity that regulates itself (a radiator valve, a wall thermostat) | Receives the zone's target temperature and is left to do its own regulation |
| **Temperature sensor** | What measures the room — a separate sensor, or a thermostat's own reading | Feeds `current_temperature` and the linked-device control loop |
| **Linked device** | A `switch` with no control loop of its own (a towel warmer, a panel heater) | Switched on and off against the measured temperature |

A zone needs at least one thermostat or one linked device. A zone with
linked devices needs a temperature sensor, because there is otherwise
nothing to regulate against; the config flow enforces both rules.

With no temperature sensor configured, the zone falls back to the mean of
its thermostats' own readings.

### Humidity

Each zone reports a humidity as the climate entity's standard
`current_humidity`, so HA's own dialogs show it too. The source, in order:

1. The zone's **humidity sensors**, if you pick any in the zone settings.
2. Otherwise, humidity sensors on the **same devices** as the zone's
   temperature sensors and thermostats. An Aqara sensor or a Tado valve
   usually carries one, so most zones need no extra setup.
3. Otherwise, the thermostats' own `current_humidity` attribute.

Several readings are averaged. A zone with none of these simply has no
humidity, and the cards leave it out.

## Schedule

Each zone has two day schedules, stored by the integration rather than on
the devices: one for **workdays** and one for **free days** (weekends and
holidays). Which one a day runs is decided for the whole house, see
[Workdays](#workdays).

A block carries a start time only and runs until the next block begins,
wrapping past midnight. Gaps and overlaps are therefore structurally
impossible, which is the main reason for this shape. Before a day's first
block, the previous day's last block is still running, whichever schedule
that day used.

```yaml
action: luna_climate.set_schedule
target:
  entity_id: climate.luna_wohnzimmer
data:
  workday:
    - {start: "05:30", value: 21}
    - {start: "08:00", value: "off"}
    - {start: "17:00", value: 21.5}
    - {start: "22:30", value: 18}
  free:                              # optional; leave out to keep it as is
    - {start: "08:00", value: 21}
    - {start: "23:00", value: 18}
```

`value` is one of:

| Value | Thermostats | Linked devices |
|---|---|---|
| `off` | Switched off | Switched off |
| `18`–`25` | Setpoint | On below target, off above, against the measured temperature |
| `max` | Setpoint 27 °C, clamped per device | On, unconditionally |

`max` is clamped to whatever each device reports as its own `max_temp`, so a
valve that tops out at 25 °C is not asked for 27 °C.

## What decides a zone's target

Highest priority first:

1. **Pause** — heating off for a while because it is too warm; see [Heating pause](#heating-pause)
2. **Boost** — a temporary target with an expiry. Setting a target ends it; a second boost restarts the timer instead of stacking
3. **Manual mode** — the zone's own setpoint, schedule ignored
4. **Away** — nobody is home and the zone follows away mode. Away only ever lowers the target: an `off` block stays off
5. **Schedule** — the block in force right now

The active source is visible on the climate entity as `luna_source`.

### Workdays

Under **Configure → Workdays**, pick a `binary_sensor` or `input_boolean`
that is on for a workday. The [Workday](https://www.home-assistant.io/integrations/workday/)
integration is the usual choice, and it knows public holidays.

Also say which day it describes:

- **The next day** (the default; Workday with `days_offset: 1`). On
  Friday evening such a sensor already says "Saturday is free", yet Friday
  itself must keep running the workday schedule until midnight. So Luna
  records what the sensor said on each day, and today's schedule is what it
  said *yesterday*. The record is stored, so a restart does not lose it.
- **The current day** (Workday with `days_offset: 0`). The schedule
  follows the sensor directly.

Without a sensor, or before the first reading has been recorded, Monday to
Friday count as workdays.

`sensor.luna_climate_day_type` shows today's type (`workday` / `free`),
with tomorrow's in `luna_tomorrow` and whether the sensor decided it in
`luna_from_entity`. Each zone's climate entity carries `luna_day_type` too.

### Away

Home/away is one household-wide state. The presence entities are picked
once under **Configure → Presence** (`person`, `device_tracker`,
`input_boolean` or `binary_sensor`), and the house is away when *all* of
them are away. `person` and `device_tracker` count as home when they read
`home`; the others when they are `on`. With no presence entities the house
is never away. An unknown or unavailable tracker does not count as away,
because otherwise a restart would cool the house down.

`binary_sensor.luna_climate_home` shows the result: on while anyone is home.

Each zone decides whether it follows away mode with the **Follows home/away**
option under **Configure → Edit zone**. It is on by default. A bathroom that should stay on
schedule regardless can turn it off. The away temperature is one value for
the house: `number.luna_climate_away_temperature`.

> Upgrading from 0.3: presence entities used to be picked per zone. They are
> merged into the global list automatically, and zones that had none are set
> not to follow away mode, so nothing changes behaviour.

> Upgrading from 0.4, which is automatic:
> - each weekday schedule is split in two: the workday schedule comes from Monday (or the first weekday with blocks), the free-day schedule from Saturday (or Sunday)
> - the per-zone away temperatures become one global value, the most common of them
> - night mode, the night temperature, the night window and the lowest-battery sensor are removed along with their entities

### Precomfort

`luna_climate.start_precomfort` suppresses away mode across every zone, so
each one resumes its current schedule block, and the house is warm when you
arrive.

Luna can start it by itself: under **Configure → Precomfort geofence**,
pick a zone around home (larger than the home zone, a few kilometres say)
and the people whose arrival counts. When one of them enters that zone
*from outside* while nobody is home, precomfort starts. Crossing the same
zone on the way *out* (coming from home) does not count. Nor does anything
happen while someone is already home.

It clears as soon as any presence entity turns on, or after
`number.luna_climate_precomfort_timeout` minutes if nobody arrives — so
driving past the outer fence and not coming home does not heat the house
all evening.

### Boost

```yaml
action: luna_climate.boost
target:
  entity_id: climate.luna_bad
data:
  duration: 30        # minutes
  # temperature: 24   # optional; otherwise target (or room, if warmer) + boost offset
```

What a boost does:

- **Target:** the schedule's (or the manual) target plus
  `number.luna_<zone>_boost_offset` (default +2 °C). It starts from the
  schedule even while nobody is home, so boosting from away warms the room.
  When the room is already warmer than that target, the offset is added to
  the room temperature instead, so the thermostat really opens (a room at
  24.4 °C with a 22.5 °C schedule boosts to 26.5, which Tado caps at 25).
- **From off or max:** the zone boosts to max, which is each device's
  highest setpoint. For Tado that is 25 °C.
- **Thermostats** receive the boosted target through `climate.set_temperature`
  (switched to heat first if they were off).
- **Linked devices** regulate against it, or run unconditionally at max.

Some integrations, TadoLocal among them, do not declare their setpoint
range, so Home Assistant reports a generic 7–35 °C. Luna knows Tado's real
5–25 °C and clamps to it.

If a thermostat still shows a different target three minutes after being
sent one, Luna logs a warning and lists it in the zone's
`luna_unresponsive` attribute. The detail view then flags that thermostat.
From that point the command is repeated every ten minutes rather than every
minute. The device's own integration log usually says why.

When a boost expires the zone returns to whatever applies *at that moment* —
the current schedule block, not the one that was running when the boost
started. Boosts and precomfort are held in memory: restarting Home
Assistant ends them, and each zone returns to its schedule.

### Heating pause

When a room is simply too warm, pause its heating instead of editing the
schedule:

```yaml
action: luna_climate.pause
target:
  entity_id: climate.luna_kuche
data:
  duration: 30        # minutes; leave out to pause until the next block
```

Or pick `30`, `60` or `next_block` on `select.luna_<zone>_heating_pause`
(`off` ends a pause). While paused the zone is off (`luna_source: pause`,
`luna_pause_ends_at` on the climate entity). When the pause ends the zone
returns to whatever applies at that moment. A pause ends a running boost
and the other way round; setting a target, turning the zone on or
`luna_climate.cancel_pause` end it early. Unlike a boost, a pause survives
a restart. Pausing until the next block needs a schedule with an upcoming
block; otherwise give a duration.

### Open windows

Opening a window in winter drops the room temperature by a degree or more
within minutes. A thermostat reacts at once: the gap between target and
reading is large, so the valve opens fully, heats the open window, and is
still running flat out after the window is closed, although the room would
recover most of the drop by itself from the warm walls.

Luna watches each zone's temperature for that signature, a fall of at least
`number.luna_<zone>_window_detection_temperature_drop` (default 1.0 °C,
`0` turns it off) within ten minutes, and then:

1. **Holds heating off** while the temperature keeps falling
   (`binary_sensor.luna_<zone>_window_open_detected` is on). Once it has not
   set a new low for five minutes (the window is closed or the room has
   settled), or after 45 minutes at the latest, it moves on to
2. **Recovers gently.** The setpoint sent to the devices is capped at the
   measured temperature + 0.5 °C, and the margin grows by 0.5 °C every ten
   minutes until it meets the real target. The valve sees only a small gap
   and opens partly instead of fully, and the room's own rebound does most
   of the work.

A second sharp drop during recovery starts over with the hold. The zone's
own target stays what the schedule says; `luna_window` (`hold` / `ramp`) and
`luna_effective_target` on the climate entity show what is actually sent.
Detection works from temperature alone, so it needs no window contacts.

### Zone health

`sensor.luna_<zone>_health` says whether the zone does what it is told:

| State | Meaning |
|---|---|
| `ok` | Fine, or monitoring is suspended (see `luna_monitoring`) |
| `not_reaching` | Still more than 0.3 °C below the target after `number.luna_<zone>_time_to_reach_target` (default 60 min), counted from the target change or from when the room fell below it |
| `overshoot` | More than `number.luna_<zone>_overshoot_threshold` (default 1.0 °C) above the target for ten minutes, after the room had reached the target or while something still heats. A room still cooling down after its target was lowered is not an overshoot |
| `unresponsive` | A thermostat ignores the setpoint it is sent (see `luna_unresponsive`) |
| `unknown` | No temperature reading |

Monitoring is suspended while the zone is off, paused, recovering from an
open window or running `max` (`luna_suspended_reason`); it starts afresh
afterwards. The attributes carry the target, the measured temperature, the
deviation and since when the problem has existed. Luna itself only reports:
notifications are left to automations, for example on a state change to
anything but `ok`. The climate entity mirrors the state as `luna_health`.

## Linked devices

A linked device has no feedback of its own, so Luna runs a bang-bang
controller for it:

- **Hysteresis** (default 0.3 °C) — on below `target − h`, off above
  `target + h`, untouched in between. In a zone that also has a radiator
  valve, the valve holds the room near target and the linked device sits
  near its threshold, so a wider deadband (0.5 °C) is worth trying.
- **Minimum cycle time** (default 10 min) — a state change requested inside
  the window is deferred, not dropped, and applied once the window expires.

The minimum cycle exists to damp Luna's own control loop, so the window
starts already expired after a restart. Home Assistant stamps restored
states with the restart time, so taking their `last_changed` at face value
would freeze every linked device for a full cycle after each restart —
possibly leaving one running that should be off.

Sensor placement matters more than any of these numbers. In a bathroom
heated only by a towel warmer, a sensor mounted near the warmer will satisfy
early and leave the room cold.

## Entities per zone

| Entity | Purpose |
|---|---|
| `climate.luna_<zone>` | The zone. Setting a temperature switches it to manual and ends any boost; `off` holds it off; `heat` resumes the schedule |
| `select.luna_<zone>_mode` | Schedule or manual |
| `number.luna_<zone>_boost_offset` | Added to the current target by `boost` |
| `number.luna_<zone>_hysteresis` | Linked-device deadband |
| `number.luna_<zone>_minimum_cycle_time` | Linked-device minimum cycle |
| `sensor.luna_<zone>_scheduled_temperature` | The block value alone, with `luna_block_start` / `luna_block_end` |
| `sensor.luna_<zone>_boost_ends_at` | Timestamp, empty when idle |
| `binary_sensor.luna_<zone>_battery` | On when any battery behind the zone is low; see below |
| `sensor.luna_<zone>_heating_today` | Hours the zone heated today; `luna_average_hours` is the mean of the last seven days |
| `select.luna_<zone>_heating_pause` | Pause heating for 30 or 60 minutes or until the next block; `off` ends the pause |
| `sensor.luna_<zone>_health` | `ok`, `not_reaching`, `overshoot`, `unresponsive` or `unknown`; see [Zone health](#zone-health) |
| `binary_sensor.luna_<zone>_window_open_detected` | On while heating is held off after a sharp temperature drop |
| `number.luna_<zone>_time_to_reach_target` | How long the zone may take to reach a new target before it counts as `not_reaching` |
| `number.luna_<zone>_overshoot_threshold` | How far above the target counts as an overshoot |
| `number.luna_<zone>_window_detection_temperature_drop` | Fall within ten minutes that counts as an open window; `0` turns detection off |
| `button.luna_<zone>_schedule_details` | On the zone's device page: opens the detail view and schedule editor in your browser |

For the whole house:

| Entity | Purpose |
|---|---|
| `binary_sensor.luna_climate_home` | On while anyone is home |
| `number.luna_climate_away_temperature` | What zones that follow away drop to |
| `sensor.luna_climate_day_type` | `workday` or `free` today |
| `number.luna_climate_precomfort_timeout` | How long precomfort waits for someone to arrive |

### When is a zone heating?

A zone is heating when any of these is true:

- a thermostat's `hvac_action` is `heating`
- a thermostat that reports no `hvac_action` has a heating binary sensor on
  the same device, and it is on. TadoLocal works this way: its climate
  entities carry no `hvac_action`, and the zone's `…_heating` binary sensor
  says whether Tado is calling for heat.
- a linked device is on

The zone's climate entity reports the result as its own `hvac_action`, and
it updates the moment one of these changes.

### Heating time and history

Once a minute Luna adds up how long each zone has been heating. That gives
`sensor.luna_<zone>_heating_today`, which resets at midnight, and a
seven-day average. Only days Luna actually saw count towards the average.

It also keeps one sample per zone every five minutes for 48 hours (measured
temperature, target, and whether it heated), in its own small store. The
overview card draws from these samples.

The first time a zone starts with this version, both are filled from the
recorder's history: temperatures from the zone's climate entity, heating from
the same sources as above, so the chart and the
average are there straight away. This needs the recorder, which is on by
default. Without it they fill up from then on.

### Battery reporting

A zone's batteries rarely sit on the entities you configure. With
TadoLocal, a Tado zone's climate entity belongs to a *zone* device, and the
valves and wireless sensors in that zone are separate devices connected
via it. So Luna starts at the device of every entity configured in the zone
and walks down to every device registered via it, however deep, collecting
all battery entities on the way:

- a percentage (Aqara, Homematic and similar) is low below 5 %
- a flag (`binary_sensor` with device class battery, which is what Tado
  reports) is low when it is on

`binary_sensor.luna_<zone>_battery` is on as soon as any of them is low.
Its `luna_batteries` attribute lists every battery with its device name,
reading and verdict. The cards show a green battery icon when all is well
and an orange one when anything is low. Devices that finish loading after
Luna are picked up within a minute.

Tado's flag comes from the cloud metadata sync. With the bridge blocked from
the internet it may be stale or absent, so treat the valves' own low-battery
display as the final word.

## Dashboard cards

The integration ships five cards and loads them itself, so no dashboard
resource needs adding. After updating, reload the browser once.

### `custom:luna-overview-card`

```yaml
type: custom:luna-overview-card
title: Climate         # optional
hours: 24              # optional: 12, 24 or 48 (switchable on the card)
entities: []           # optional: which zones; default all
```

A full-width card for the whole house:

- **Chart:** each zone's measured temperature over the chosen hours, drawn
  against the time of day. Each zone keeps its own colour (the order is
  checked for colour-blind safety in light and dark themes).
  - Hover, or focus the chart and use the arrow keys, to read every zone's
    value at that moment.
  - Tap a zone to bring its line forward, with its target (dashed) and the
    time it spent heating (shaded).
- **One row per zone:** now, target, humidity and average heating hours per
  day, a "Heating" marker while it heats, and today's schedule strip. The
  arrow opens the zone's detail view.

`show_zones: false` replaces the zone rows with a compact legend, for
dashboards that already show the zones as cards.

### Detail view and schedule editor

Tapping a zone card opens its detail view; tapping the schedule strip opens
it on the schedule. The same view opens from **Settings → Devices &
services → Luna Climate → *zone* → Schedule & details**, and from any
`more-info` action on a Luna zone (such as holding the boost badge).

- **Overview** shows current and target temperature, humidity, the active
  source, boost buttons, home/away with the away temperature and today's
  day type, every thermostat, sensor and linked device with its state, the
  batteries with an overall status, and the zone's settings. Tap any row
  to open Home Assistant's own dialog for that entity.
- **Schedule** edits the two day schedules, opening on the one that runs
  today:
  - drag a handle to move a start time (15-minute steps; arrow keys work too)
  - tap a block to set Off, a temperature from 18 to 25 °, or Max, or to type
    exact times
  - **Add block** splits the selected block, **Remove** deletes it
  - **Copy to …** replaces the other schedule with this one
  - **Copy to zones** writes this zone's workday schedule, free-day
    schedule or both into the zones you pick. It's a one-time copy; the
    zones are not linked
  - the hatched section at the start of the day is the evening before
    carrying over midnight

  Nothing is written until **Save**, and closing with unsaved changes asks
  first.

### `custom:luna-zone-card`

```yaml
type: custom:luna-zone-card
entity: climate.luna_wohnzimmer
boost_durations: [30, 60]   # optional, up to four buttons
show_schedule: true         # optional
show_stepper: true          # optional
show_humidity: true         # optional
```

- **Dial:** runs from Off on the left to Max on the right, the same values a
  schedule block can take. The white ring is the measured temperature and
  the coloured handle is the target. The bright stretch between them is the
  gap still to heat.
- **Colour** shows why the target is what it is: orange = schedule or
  manual, blue = away, deep orange = boost, grey = off.
- **Dragging** the handle or pressing − / + previews locally and sends one
  `set_target` when you let go (or 0.9 s after the last press). That pauses
  the schedule and ends any running boost. **Resume schedule** appears in
  the caption.
- **Schedule strip:** today's blocks, a marker for now, and the next change.
  "Now" is taken in Home Assistant's time zone, not the phone's.
- **Boost buttons** change to a progress bar with a live countdown; tap it to
  cancel.
- **Layout:** full width in the sections view, min half width. The dial stops
  growing at 380 px so the card stays compact in wide columns.

### `custom:luna-zone-compact-card`

The zone without the dial: mode, temperature and humidity as three tiles,
over the same schedule strip. Made for overview dashboards.

```yaml
type: custom:luna-zone-compact-card
entity: climate.luna_wohnzimmer
show_humidity: true   # optional
```

The temperature tile also shows where the zone is heading (`19.8° → 21.5°`);
at half width that target and the mode icon drop out to keep the tiles
readable. The humidity tile only appears when the zone has a humidity
reading. Tapping the header opens the zone's details.

The header flags what needs a look (health, open window, low battery).
Two round buttons boost the zone or pause its heating for 30 minutes, and
end either again; `show_actions: false` hides them.

### `custom:luna-status-card`

Whether the heating does what it should, in one card:

```yaml
type: custom:luna-status-card
title: Heizung        # optional
entities: [...]       # optional: which zones, default all
```

A headline (all good, or how many problems), then only what has
something to say: **needs attention** lists zones whose health is not
`ok`, zones that are unavailable and low batteries; **active now** lists
open windows being waited out, heating pauses, boosts and manual mode,
each with the action that ends it. Three figures close the card: zones
heating, average temperature, average humidity. Tapping a row opens the
zone's details.

### `custom:luna-boost-badge`

```yaml
type: custom:luna-boost-badge
entity: climate.luna_bad
duration: 30          # optional
show_humidity: true   # optional, shows "19.8° · 52%" while idle
hold_action:          # optional, default: opens the detail view
  action: more-info
```

Tap boosts, tap again cancels. A ring around the icon counts the boost down,
the icon turns into a flame while the zone is heating, and an orange dot
means a low battery somewhere in the zone.

### `custom:luna-badge-card`

The same pill, for any entity. Every text-like field takes a plain value or a
Jinja template, rendered live by Home Assistant:

```yaml
type: custom:luna-badge-card
entity: sensor.washing_machine
name: Washer                                               # small line
content: "{{ states('sensor.washer_remaining') }} min left" # bold line
icon: mdi:washing-machine
color: "{{ 'blue' if is_state('sensor.washing_machine', 'running') else 'grey' }}"
progress: "{{ states('sensor.washer_progress') }}"           # 0-100, ring
indicator: "{{ is_state('binary_sensor.washer_door', 'on') }}" # dot when truthy
indicator_color: amber
tap_action: { action: more-info }                           # standard actions
hold_action: { action: none }
double_tap_action: { action: none }
```

`color` takes Home Assistant's colour names (`orange`, `blue`, `teal`, …),
which follow your theme, or any CSS colour. Without `name` / `content`, the
card shows the entity's name and its formatted state.

All three cards have a visual editor, follow the active theme (light and
dark), and speak English and German. Colours can be overridden per theme
with `--luna-heat-color`, `--luna-boost-color`, `--luna-away-color`,
`--luna-off-color` and `--luna-max-color`.

### Building the cards

The compiled bundle is committed, so this is only needed when you change the
TypeScript in `frontend/src`:

```sh
cd frontend
npm install
npm run build      # typecheck, then bundle into custom_components/luna_climate/frontend/
```

## Services

| Service | What it does |
|---|---|
| `luna_climate.boost` | Raise a zone's target for a set time |
| `luna_climate.cancel_boost` | End a boost early |
| `luna_climate.pause` | Turn a zone's heating off for a duration, or until the next block |
| `luna_climate.cancel_pause` | End a heating pause early |
| `luna_climate.start_precomfort` | Suppress away mode everywhere |
| `luna_climate.clear_precomfort` | End the precomfort period now |
| `luna_climate.set_target` | Hold a zone at `off`, `max` or a temperature; ends any boost |
| `luna_climate.resume_schedule` | Hand a zone back to its schedule |
| `luna_climate.set_schedule` | Replace a zone's workday and/or free-day schedule |
| `luna_climate.get_schedule` | Return a zone's two schedules (response service) |
| `luna_climate.cool_for` | Reserved for AC; not implemented |

## Websocket API

Used by the cards, and available to anything else:

- `luna_climate/zones` — every zone with state, schedule, settings and device lists
- `luna_climate/schedule/get` — `{zone_id}` → `{schedules: {workday, free}, day_types: {yesterday, today, tomorrow, from_entity}}`
- `luna_climate/schedule/set` — `{zone_id, schedules: {workday?, free?}}`, same result
- `luna_climate/subscribe_ui` — events asking this user's browser to open a
  zone's detail view (sent by the device-page button)
- `luna_climate/history` — `{hours?}` (up to 48) → `{step, now, zones: [{zone_id, name, samples: [[unix, temperature, target, heating], ...], heating: {today, average, days}}]}`

All logic lives in Python and every part of it is exposed as an entity, so a
card broken by a Home Assistant frontend update is a cosmetic problem rather
than a cold house.

## Design notes

- **Re-evaluation** runs every minute, plus on any change to a watched
  sensor, presence entity or linked device. A request arriving while an
  apply is in flight sets a dirty flag and the loop runs again, so a
  threshold crossed mid-apply is not missed until the next tick.
- **Structure vs. runtime state.** The config entry holds only which entity
  plays which role. Everything tunable is runtime state in a versioned
  store, so temperatures can be changed without reconfiguring anything and
  the block format can be migrated later.
- **A bad zone cannot stop the others.** Failures are caught per zone, and
  an unparseable schedule logs and yields no blocks rather than raising.

## Development

```sh
pip install -r requirements_test.txt
pytest                                   # 47 tests, inside a real Home Assistant
python -m script.hassfest --integration-path custom_components/luna_climate   # from a home-assistant/core checkout
```

The integration tests run Luna inside Home Assistant's own test framework
against a real `generic_thermostat` (standing in for a radiator valve with a
25 °C ceiling) and a real `input_boolean` towel warmer, and move the clock
through a whole day: block changes, drift correction, away, precomfort and
its timeout, boost expiry, manual control, the minimum cycle and the
deadband, a reload, zone removal, the websocket API and the card bundle.

GitHub Actions run hassfest, the HACS validation, the tests, and check that
the committed card bundle matches a fresh build.

## Releasing

1. Bump `version` in `custom_components/luna_climate/manifest.json` (it also
   busts the browser cache for the cards). If the cards changed, bump
   `frontend/package.json` and `VERSION` in `frontend/src/index.ts` too, then
   `npm run build` in `frontend/`.
2. Commit, tag `vX.Y.Z`, push the tag.
3. Create a GitHub release from the tag. HACS offers releases as updates.
