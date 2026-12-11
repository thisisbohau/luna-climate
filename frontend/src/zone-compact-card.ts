/**
 * `custom:luna-zone-compact-card` — a Luna zone without the dial.
 *
 * Three stats (mode, temperature, humidity) over the schedule strip. Meant
 * for overview dashboards where the full card would be too tall; the
 * header opens the zone's details for anything more.
 *
 * Pills in the header flag what needs a look (health, open window, low
 * battery); two round buttons boost the zone or pause its heating for 30
 * minutes, and end either again.
 *
 *   type: custom:luna-zone-compact-card
 *   entity: climate.luna_wohnzimmer
 *   show_humidity: true     # optional
 */

import { LitElement, css, html, nothing, unsafeCSS, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { openZoneDialog } from "./zone-dialog";
import { LUNA, tint } from "./colors";
import type { ZoneHealth } from "./zone";
import { localize, type StringKey } from "./i18n";
import { ScheduleController, renderScheduleStrip, scheduleStripStyles } from "./schedule-strip";
import type { HomeAssistant, LovelaceCardConfig } from "./types";
import {
  formatHumidity,
  formatTemp,
  isBoosting,
  isLunaZone,
  isPaused,
  readBattery,
  readZone,
  zoneColor,
  zoneIcon,
  type ZoneSource,
  type ZoneView,
} from "./zone";

export interface ZoneCompactCardConfig extends LovelaceCardConfig {
  entity: string;
  name?: string;
  icon?: string;
  show_humidity?: boolean;
  /** Boost and pause buttons in the header (default true). */
  show_actions?: boolean;
}

const HEALTH_PILL: Record<Exclude<ZoneHealth, "ok">, { icon: string; label: StringKey }> = {
  not_reaching: { icon: "mdi:thermometer-chevron-down", label: "hs_not_reaching" },
  overshoot: { icon: "mdi:thermometer-chevron-up", label: "hs_overshoot" },
  unresponsive: { icon: "mdi:radiator-disabled", label: "hs_unresponsive" },
  unknown: { icon: "mdi:thermometer-off", label: "hs_unknown" },
};

const MODE: Record<ZoneSource, { icon: string; label: StringKey }> = {
  schedule: { icon: "mdi:calendar-clock", label: "schedule" },
  manual: { icon: "mdi:hand-back-right-outline", label: "manual" },
  away: { icon: "mdi:home-export-outline", label: "away" },
  boost: { icon: "mdi:fire", label: "boost" },
  pause: { icon: "mdi:pause-circle-outline", label: "paused" },
  none: { icon: "mdi:calendar-remove-outline", label: "no_schedule" },
};

export class LunaZoneCompactCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private config?: ZoneCompactCardConfig;

  private tickTimer?: number;
  private tickEvery = 0;

  private readonly scheduleCtl = new ScheduleController(this, () => ({
    hass: this.hass,
    zone: this.zone,
    enabled: true,
  }));

  setConfig(config: ZoneCompactCardConfig): void {
    if (!config?.entity) throw new Error("Set the entity of a Luna Climate zone");
    this.config = { show_humidity: true, show_actions: true, ...config };
  }

  static getStubConfig(hass: HomeAssistant): ZoneCompactCardConfig {
    const entity =
      Object.keys(hass.states).find((id) => isLunaZone(hass.states[id])) ?? "climate.luna_zone";
    return { type: "custom:luna-zone-compact-card", entity };
  }

  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: true,
          selector: { entity: { filter: { integration: "luna_climate", domain: "climate" } } },
        },
        {
          type: "grid",
          name: "",
          schema: [
            { name: "name", selector: { text: {} } },
            { name: "icon", selector: { icon: {} } },
          ],
        },
        { name: "show_humidity", selector: { boolean: {} } },
        { name: "show_actions", selector: { boolean: {} } },
      ],
      computeLabel: (s: { name: string }) =>
        ({
          entity: "Luna zone",
          name: "Name",
          icon: "Icon",
          show_humidity: "Show humidity",
          show_actions: "Boost and pause buttons",
        })[s.name] ?? s.name,
    };
  }

  getCardSize(): number {
    return 3;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this.tickTimer);
    this.tickTimer = undefined;
    this.tickEvery = 0;
  }

  private get zone(): ZoneView | undefined {
    const stateObj = this.config && this.hass?.states[this.config.entity];
    return stateObj && isLunaZone(stateObj) ? readZone(stateObj) : undefined;
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    const zone = this.zone;
    if (!zone) return;
    // Boost minutes need a refresh; otherwise twice a minute moves the
    // "now" marker along the strip.
    const every = isBoosting(zone) || isPaused(zone) ? 10000 : 30000;
    if (every !== this.tickEvery) {
      window.clearInterval(this.tickTimer);
      this.tickEvery = every;
      this.tickTimer = window.setInterval(() => this.requestUpdate(), every);
    }
  }

  private moreInfo(): void {
    if (this.config) openZoneDialog(this.config.entity, "overview", this.hass);
  }

  private openSchedule(): void {
    if (this.config) openZoneDialog(this.config.entity, "schedule", this.hass);
  }

  protected render() {
    if (!this.config || !this.hass) return nothing;
    const hass = this.hass;
    const stateObj = hass.states[this.config.entity];
    if (!stateObj || !isLunaZone(stateObj)) {
      return html`<ha-card class="message">
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        <span>${localize(hass, "not_luna", { entity: this.config.entity })}</span>
      </ha-card>`;
    }

    const zone = readZone(stateObj);
    const L = (key: StringKey, vars?: Record<string, string | number>) => localize(hass, key, vars);
    const color = zoneColor(zone);
    const boosting = isBoosting(zone);
    const mode = zone.precomfort && zone.source === "schedule"
      ? { icon: "mdi:map-marker-radius-outline", label: "precomfort" as StringKey }
      : MODE[zone.source] ?? MODE.none;

    let modeValue = L(mode.label);
    // Narrow cards drop the word and keep the icon and the time.
    let modeShort: string | undefined;
    const paused = isPaused(zone);
    if (paused && zone.pauseEndsAt) {
      const left = Math.max(1, Math.ceil((zone.pauseEndsAt - Date.now()) / 60000));
      modeShort = left <= 90
        ? `${left} ${L("min")}`
        : new Date(zone.pauseEndsAt).toLocaleTimeString(hass.locale?.language ?? "en", { hour: "2-digit", minute: "2-digit", timeZone: hass.config.time_zone });
      modeValue = `${L("paused")} · ${modeShort}`;
    } else if (boosting) {
      const left = Math.max(0, zone.boostEndsAt! - Date.now());
      modeShort = `${Math.ceil(left / 60000)} ${L("min")}`;
      modeValue = `${L("boost")} · ${modeShort}`;
    } else if (zone.value === "off" && zone.source !== "manual") {
      modeValue = `${L(mode.label)} · ${L("off")}`;
    }

    const target = zone.value === "off" ? L("off") : formatTemp(zone.value, hass);
    const temp = zone.current !== undefined ? formatTemp(zone.current, hass) : "–";
    const showHumidity = this.config.show_humidity !== false && zone.humidity !== undefined;
    const battery = readBattery(hass, zone.entityId);

    const style = `--zone-color: ${color}; --zone-shape: ${tint(color, 16)};`;
    const health = zone.available && zone.health !== "ok" ? HEALTH_PILL[zone.health] : undefined;
    const showActions = this.config.show_actions !== false && zone.available;
    const call = (service: string, data: Record<string, unknown> = {}) =>
      void hass.callService("luna_climate", service, { entity_id: zone.entityId, ...data });

    return html`
      <ha-card style=${style} class=${zone.available ? "" : "unavailable"}>
        <div class="top">
        <button class="header" type="button" @click=${this.moreInfo} aria-label=${zone.name}>
          <span class="shape"><ha-icon .icon=${zoneIcon(zone, this.config.icon)}></ha-icon></span>
          <span class="name">${this.config.name ?? zone.name}</span>
          ${health
            ? html`<span class="pill problem"><ha-icon .icon=${health.icon}></ha-icon>${L(health.label)}</span>`
            : nothing}
          ${zone.window
            ? html`<span class="pill window">
                <ha-icon .icon=${zone.window === "hold" ? "mdi:window-open-variant" : "mdi:trending-up"}></ha-icon>
                ${L(zone.window === "hold" ? "pill_window" : "pill_ramp")}
              </span>`
            : nothing}
          ${battery
            ? battery.low
              ? html`<span class="battery low" title=${`${L("battery")}: ${L("battery_low")}`}>
                  <ha-icon icon="mdi:battery-alert-variant-outline"></ha-icon>
                  ${L("battery_low")}
                </span>`
              : html`<span class="battery ok" title=${`${L("battery")}: ${L("battery_ok")}`}>
                  <ha-icon icon="mdi:battery-check"></ha-icon>
                </span>`
            : nothing}
        </button>
        ${showActions
          ? html`<div class="actions">
              <button
                type="button"
                class="act boost ${boosting ? "on" : ""}"
                aria-pressed=${boosting ? "true" : "false"}
                aria-label=${boosting ? L("cancel_boost_aria", { zone: zone.name }) : L("boost_30_aria", { zone: zone.name })}
                title=${boosting ? L("cancel_boost_aria", { zone: zone.name }) : L("boost_30_aria", { zone: zone.name })}
                @click=${() => (boosting ? call("cancel_boost") : call("boost", { duration: 30 }))}
              >
                <ha-icon icon="mdi:fire"></ha-icon>
              </button>
              <button
                type="button"
                class="act pause ${paused ? "on" : ""}"
                aria-pressed=${paused ? "true" : "false"}
                aria-label=${paused ? L("end_pause_aria", { zone: zone.name }) : L("pause_aria", { zone: zone.name })}
                title=${paused ? L("end_pause_aria", { zone: zone.name }) : L("pause_aria", { zone: zone.name })}
                @click=${() => (paused ? call("cancel_pause") : call("pause", { duration: 30 }))}
              >
                <ha-icon icon="mdi:pause"></ha-icon>
              </button>
            </div>`
          : nothing}
        </div>

        <div class="stats ${showHumidity ? "three" : "two"}">
          <div class="stat mode">
            <span class="label">${L("mode")}</span>
            <span class="value">
              <ha-icon .icon=${mode.icon}></ha-icon>
              <span class="text ${modeShort ? "long" : ""}">${zone.available ? modeValue : L("unavailable")}</span>
              ${modeShort && zone.available ? html`<span class="text short">${modeShort}</span>` : nothing}
            </span>
          </div>
          <div class="stat">
            <span class="label">${L("temperature")}</span>
            <span class="value">
              ${zone.heating ? html`<ha-icon class="flame" icon="mdi:fire"></ha-icon>` : nothing}
              <span class="text">${temp}</span>
              <span class="target" title=${L("target")}>→ ${target}</span>
            </span>
          </div>
          ${showHumidity
            ? html`<div class="stat">
                <span class="label">${L("humidity")}</span>
                <span class="value">
                  <ha-icon class="water" icon="mdi:water-percent"></ha-icon>
                  <span class="text">${formatHumidity(zone.humidity!, hass)}</span>
                </span>
              </div>`
            : nothing}
        </div>

        ${renderScheduleStrip({
          hass,
          schedule: this.scheduleCtl.schedule,
          source: zone.source,
          onOpen: () => this.openSchedule(),
              onResume: () => void hass.callService("luna_climate", "resume_schedule", { entity_id: zone.entityId }),
        })}
      </ha-card>
    `;
  }

  static styles = [
    scheduleStripStyles,
    css`
      :host {
        display: block;
      }
      ha-card {
        padding: 12px 16px 10px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        box-sizing: border-box;
        height: 100%;
        font-variant-numeric: tabular-nums;
        container-type: inline-size;
      }
      ha-card.message {
        flex-direction: row;
        align-items: center;
        gap: 12px;
        color: var(--error-color);
      }
      ha-card.unavailable .stats,
      ha-card.unavailable .schedule {
        opacity: 0.5;
      }
      .top {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }
      .header {
        all: unset;
        flex: 1;
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
        cursor: pointer;
        border-radius: 18px;
      }
      .header:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }
      .shape {
        flex: none;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--zone-shape);
        color: var(--zone-color);
        --mdc-icon-size: 20px;
      }
      .name {
        flex: 1;
        min-width: 0;
        font-size: var(--ha-font-size-m, 15px);
        font-weight: var(--ha-font-weight-bold, 600);
        color: var(--primary-text-color);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .pill {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 3px;
        height: 24px;
        padding: 0 9px 0 7px;
        border-radius: 12px;
        font-size: 12px;
        font-weight: 600;
        white-space: nowrap;
        --mdc-icon-size: 15px;
      }
      .pill.problem {
        color: ${unsafeCSS(LUNA.warning)};
        background: color-mix(in srgb, ${unsafeCSS(LUNA.warning)} 16%, transparent);
      }
      .pill.window {
        color: ${unsafeCSS(LUNA.window)};
        background: color-mix(in srgb, ${unsafeCSS(LUNA.window)} 16%, transparent);
      }
      .actions {
        flex: none;
        display: flex;
        gap: 6px;
      }
      .act {
        width: 32px;
        height: 32px;
        border: none;
        border-radius: 50%;
        padding: 0;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--secondary-text-color);
        background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
        -webkit-tap-highlight-color: transparent;
        --mdc-icon-size: 17px;
        transition: background 0.15s, color 0.15s;
      }
      .act:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }
      .act.boost.on {
        color: ${unsafeCSS(LUNA.boost)};
        background: color-mix(in srgb, ${unsafeCSS(LUNA.boost)} 20%, transparent);
      }
      .act.pause.on {
        color: ${unsafeCSS(LUNA.pause)};
        background: color-mix(in srgb, ${unsafeCSS(LUNA.pause)} 20%, transparent);
      }
      @media (hover: hover) {
        .act:hover {
          color: var(--primary-text-color);
        }
      }
      .battery {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 3px;
        height: 26px;
        padding: 0 9px 0 7px;
        border-radius: 13px;
        font-size: 12px;
        font-weight: 600;
        --mdc-icon-size: 15px;
      }
      .battery.low {
        color: ${unsafeCSS(LUNA.batteryLow)};
        background: color-mix(in srgb, ${unsafeCSS(LUNA.batteryLow)} 16%, transparent);
      }
      .battery.ok {
        padding: 0;
        width: 26px;
        justify-content: center;
        color: ${unsafeCSS(LUNA.batteryOk)};
        --mdc-icon-size: 17px;
      }

      .stats {
        display: grid;
        gap: 8px;
      }
      .stats.three {
        grid-template-columns: minmax(0, 1.35fr) minmax(0, 1.2fr) minmax(0, 1fr);
      }
      .stats.two {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      }
      .stat {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
        padding: 8px 10px;
        border-radius: 12px;
        background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
      }
      .label {
        font-size: var(--ha-font-size-xs, 11px);
        line-height: 14px;
        color: var(--secondary-text-color);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .value {
        display: flex;
        align-items: center;
        gap: 4px;
        min-width: 0;
        font-size: var(--ha-font-size-m, 15px);
        line-height: 20px;
        font-weight: var(--ha-font-weight-bold, 600);
        color: var(--primary-text-color);
        --mdc-icon-size: 16px;
      }
      .value .text.short {
        display: none;
      }
      .value .text {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        min-width: 0;
      }
      .mode ha-icon,
      .value .flame {
        flex: none;
        color: var(--zone-color);
      }
      .value .water {
        flex: none;
        color: var(--luna-humidity-color, var(--blue-color, #2196f3));
      }
      .value .target {
        flex: none;
        font-size: 12px;
        font-weight: 500;
        color: var(--secondary-text-color);
        white-space: nowrap;
      }

      /* Narrow: tighter tiles, and the target moves out of the way. */
      @container (max-width: 380px) {
        .stat {
          padding: 7px 8px;
        }
        .value {
          font-size: 14px;
        }
        .value .target {
          display: none;
        }
        .mode ha-icon {
          display: none;
        }
        /* Pause and boost: icon and time instead of the word. */
        .mode:has(.short) ha-icon {
          display: inline-flex;
        }
        .value .text.long {
          display: none;
        }
        .value .text.short {
          display: inline;
        }
        /* Pills shrink to their icon. */
        .battery.low,
        .pill {
          font-size: 0;
          gap: 0;
          padding: 0;
          width: 24px;
          justify-content: center;
        }
      }
    `,
  ];
}
