/**
 * `custom:luna-status-card` — is the heating doing what it should?
 *
 * One headline for the whole house: "All good", or how many zones need
 * attention. Below it, only when there is something to say:
 *
 * - **Needs attention** — zones whose health is not `ok` (not reaching
 *   their target, overshooting, a thermostat ignoring its setpoint, no
 *   reading), zones that are unavailable, and low batteries.
 * - **Active now** — what is deliberately out of the ordinary: an open
 *   window being waited out, a heating pause, a boost, manual mode,
 *   precomfort. Each with the one action that undoes it.
 *
 * Three figures close the card: how many zones heat, and the average
 * temperature and humidity across all zones. Tapping a row opens the
 * zone's details.
 *
 *   type: custom:luna-status-card
 *   title: Heating          # optional
 *   entities: [...]         # optional: which zones, default all
 */

import { LitElement, css, html, nothing, unsafeCSS } from "lit";
import { property, state } from "lit/decorators.js";
import { LUNA, tint } from "./colors";
import { localize, type StringKey } from "./i18n";
import type { HassEntity, HomeAssistant, LovelaceCardConfig } from "./types";
import {
  formatHumidity,
  formatTemp,
  healthEntity,
  isBoosting,
  isLunaZone,
  isPaused,
  readBattery,
  readZone,
  type ZoneView,
} from "./zone";
import { openZoneDialog } from "./zone-dialog";

export interface StatusCardConfig extends LovelaceCardConfig {
  title?: string;
  entities?: string[];
}

type Severity = "problem" | "warning" | "active";

interface Item {
  severity: Severity;
  zone: ZoneView;
  icon: string;
  color: string;
  text: string;
  detail?: string;
  action?: { label: string; aria: string; run: () => void };
}

const TICK_MS = 30000;

export class LunaStatusCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private config?: StatusCardConfig;
  private timer?: number;

  setConfig(config: StatusCardConfig): void {
    this.config = { ...config };
  }

  static getStubConfig(): StatusCardConfig {
    return { type: "custom:luna-status-card" };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        {
          name: "entities",
          selector: { entity: { multiple: true, filter: { integration: "luna_climate", domain: "climate" } } },
        },
      ],
      computeLabel: (s: { name: string }) =>
        ({ title: "Title", entities: "Zones (empty: all)" })[s.name] ?? s.name,
    };
  }

  getCardSize(): number {
    return 3;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  connectedCallback(): void {
    super.connectedCallback();
    // Durations ("for 1 h 20 min") and boost minutes move on their own.
    this.timer = window.setInterval(() => this.requestUpdate(), TICK_MS);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this.timer);
  }

  private L(key: StringKey, vars?: Record<string, string | number>): string {
    return localize(this.hass, key, vars);
  }

  private zones(): ZoneView[] {
    const hass = this.hass!;
    const wanted = this.config?.entities?.length ? new Set(this.config.entities) : undefined;
    return Object.values(hass.states)
      .filter((s) => isLunaZone(s) && (!wanted || wanted.has(s.entity_id)))
      .map(readZone)
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  private duration(sinceIso?: string): string | undefined {
    if (!sinceIso) return undefined;
    const since = Date.parse(sinceIso);
    if (!Number.isFinite(since)) return undefined;
    const minutes = Math.max(1, Math.round((Date.now() - since) / 60000));
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    const dur = h ? (m ? `${h} h ${m} min` : `${h} h`) : `${m} min`;
    return this.L("since_dur", { dur });
  }

  private time(ms: number): string {
    const lang = this.hass?.locale?.language ?? "en";
    return new Date(ms).toLocaleTimeString(lang, {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: this.hass?.config.time_zone,
    });
  }

  private items(zones: ZoneView[]): Item[] {
    const hass = this.hass!;
    const items: Item[] = [];
    const call = (service: string, zone: ZoneView) => () =>
      void hass.callService("luna_climate", service, { entity_id: zone.entityId });

    for (const zone of zones) {
      if (!zone.available) {
        items.push({
          severity: "problem",
          zone,
          icon: "mdi:lan-disconnect",
          color: LUNA.warning,
          text: this.L("unavailable"),
        });
        continue;
      }

      // Health: the verdict from the integration, the numbers from its sensor.
      if (zone.health !== "ok") {
        const sensor = healthEntity(hass, zone);
        const attrs: HassEntity["attributes"] = (sensor && hass.states[sensor]?.attributes) || {};
        const target = typeof attrs.luna_target === "number" ? attrs.luna_target : zone.value;
        const current = zone.current !== undefined ? formatTemp(zone.current, hass) : undefined;
        const since = this.duration(attrs.luna_problem_since ?? attrs.luna_since);
        let text: string;
        let icon: string;
        let detail: string | undefined;
        switch (zone.health) {
          case "not_reaching":
            icon = "mdi:thermometer-chevron-down";
            text = this.L("h_not_reaching", { target: formatTemp(target, hass) });
            detail = [current && this.L("now_is", { current }), since].filter(Boolean).join(" · ");
            break;
          case "overshoot": {
            icon = "mdi:thermometer-chevron-up";
            const over = typeof attrs.luna_deviation === "number" ? attrs.luna_deviation : undefined;
            const lang = hass.locale?.language ?? "en";
            text = this.L("h_overshoot", {
              over:
                over !== undefined
                  ? `${over.toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} K`
                  : "",
            }).trim();
            detail = [current && this.L("now_is", { current }), since].filter(Boolean).join(" · ");
            break;
          }
          case "unresponsive": {
            icon = "mdi:radiator-disabled";
            const sent = Object.values(zone.unresponsive)[0];
            text =
              sent !== undefined
                ? this.L("h_unresponsive", { value: formatTemp(typeof sent === "number" ? sent : (sent as "off" | "max"), hass) })
                : this.L("h_unresponsive_plain");
            detail = since;
            break;
          }
          default:
            icon = "mdi:thermometer-off";
            text = this.L("h_unknown");
            detail = since;
        }
        items.push({ severity: "problem", zone, icon, color: LUNA.warning, text, detail: detail || undefined });
      }

      const battery = readBattery(hass, zone.entityId);
      if (battery?.low) {
        items.push({
          severity: "warning",
          zone,
          icon: "mdi:battery-alert-variant-outline",
          color: LUNA.batteryLow,
          text: this.L("battery_low_note"),
        });
      }

      // Deliberate states, each with the action that ends it.
      if (zone.window === "hold" || zone.window === "ramp") {
        items.push({
          severity: "active",
          zone,
          icon: zone.window === "hold" ? "mdi:window-open-variant" : "mdi:trending-up",
          color: LUNA.window,
          text: this.L(zone.window === "hold" ? "window_hold" : "window_ramp"),
          detail:
            zone.window === "ramp" && zone.effectiveTarget !== undefined
              ? `${formatTemp(zone.effectiveTarget, hass)} → ${formatTemp(zone.value, hass)}`
              : undefined,
        });
      }
      if (isPaused(zone)) {
        items.push({
          severity: "active",
          zone,
          icon: "mdi:pause-circle-outline",
          color: LUNA.pause,
          text: zone.pauseEndsAt ? this.L("pause_until", { time: this.time(zone.pauseEndsAt) }) : this.L("paused"),
          action: {
            label: this.L("end"),
            aria: this.L("end_pause_aria", { zone: zone.name }),
            run: call("cancel_pause", zone),
          },
        });
      } else if (isBoosting(zone)) {
        const left = Math.max(1, Math.ceil((zone.boostEndsAt! - Date.now()) / 60000));
        items.push({
          severity: "active",
          zone,
          icon: "mdi:fire",
          color: LUNA.boost,
          text: this.L("boost_note", { value: formatTemp(zone.value, hass), min: left }),
          action: {
            label: this.L("end"),
            aria: this.L("cancel_boost_aria", { zone: zone.name }),
            run: call("cancel_boost", zone),
          },
        });
      } else if (zone.source === "manual") {
        items.push({
          severity: "active",
          zone,
          icon: "mdi:hand-back-right-outline",
          color: LUNA.heat,
          text: this.L("manual_note", { value: formatTemp(zone.value, hass) }),
          action: {
            label: this.L("schedule"),
            aria: this.L("resume"),
            run: call("resume_schedule", zone),
          },
        });
      }
    }
    return items;
  }

  protected render() {
    if (!this.hass || !this.config) return nothing;
    const hass = this.hass;
    const zones = this.zones();
    const items = this.items(zones);
    const problems = items.filter((i) => i.severity === "problem");
    const warnings = items.filter((i) => i.severity === "warning");
    const attention = [...problems, ...warnings];
    const active = items.filter((i) => i.severity === "active");

    let tone: "ok" | "warning" | "problem" = "ok";
    let headline = this.L("status_ok");
    let icon = "mdi:check-circle-outline";
    if (problems.length) {
      tone = "problem";
      icon = "mdi:alert-circle-outline";
      headline = problems.length === 1 ? this.L("status_problem_one") : this.L("status_problems", { n: problems.length });
    } else if (warnings.length) {
      tone = "warning";
      icon = "mdi:information-outline";
      headline = warnings.length === 1 ? this.L("status_note_one") : this.L("status_notes", { n: warnings.length });
    }

    // The same summary the overview card uses: heating, day type, home.
    const heating = zones.filter((z) => z.heating).length;
    const dayState = Object.values(hass.states).find(
      (s) => s.entity_id.startsWith("sensor.") && s.attributes.luna_tomorrow !== undefined,
    );
    const home = Object.values(hass.states).find(
      (s) => s.entity_id.startsWith("binary_sensor.") && s.attributes.luna_presence_entities !== undefined,
    );
    const summary: string[] = [];
    if (dayState) summary.push(this.L(dayState.state === "free" ? "free_day" : "workday"));
    if (home) summary.push(home.state === "on" ? this.L("home") : this.L("everyone_away"));
    if (zones.some((z) => z.precomfort)) summary.push(this.L("precomfort"));

    const temps = zones.map((z) => z.current).filter((t): t is number => t !== undefined);
    const hums = zones.map((z) => z.humidity).filter((h): h is number => h !== undefined);
    const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
    const toneColor = tone === "problem" ? LUNA.warning : tone === "warning" ? LUNA.batteryLow : LUNA.ok;

    return html`
      <ha-card style=${`--tone: ${toneColor}; --tone-soft: ${tint(toneColor, 16)};`}>
        <div class="hero ${tone}">
          <span class="badge"><ha-icon .icon=${icon}></ha-icon></span>
          <div class="titles">
            ${this.config.title ? html`<span class="eyebrow">${this.config.title}</span>` : nothing}
            <h2>${headline}</h2>
            ${summary.length ? html`<span class="summary">${summary.join(" · ")}</span>` : nothing}
          </div>
        </div>

        ${attention.length ? this.renderList(this.L("section_attention"), attention) : nothing}
        ${active.length ? this.renderList(this.L("section_active"), active) : nothing}

        <div class="kpis">
          <div class="kpi">
            <ha-icon class=${heating ? "flame" : ""} icon="mdi:fire"></ha-icon>
            <span class="value">${heating}<span class="of"> / ${zones.length}</span></span>
            <span class="label">${this.L("heating_count")}</span>
          </div>
          <div class="kpi">
            <ha-icon icon="mdi:thermometer"></ha-icon>
            <span class="value">${temps.length ? formatTemp(Math.round(avg(temps) * 10) / 10, hass) : "–"}</span>
            <span class="label">${this.L("avg_temp")}</span>
          </div>
          <div class="kpi">
            <ha-icon class="water" icon="mdi:water-percent"></ha-icon>
            <span class="value">${hums.length ? formatHumidity(avg(hums), hass) : "–"}</span>
            <span class="label">${this.L("avg_humidity")}</span>
          </div>
        </div>
      </ha-card>
    `;
  }

  private renderList(title: string, items: Item[]) {
    const hass = this.hass!;
    return html`
      <section>
        <h3>${title}</h3>
        <ul>
          ${items.map(
            (item) => html`<li class=${item.severity} style=${`--c: ${item.color}; --c-soft: ${tint(item.color, 16)};`}>
              <button
                type="button"
                class="row"
                @click=${() => openZoneDialog(item.zone.entityId, "overview", hass)}
                aria-label=${`${item.zone.name}: ${item.text}`}
              >
                <span class="icon"><ha-icon .icon=${item.icon}></ha-icon></span>
                <span class="texts">
                  <span class="line"><span class="zone">${item.zone.name}</span><span class="text">${item.text}</span></span>
                  ${item.detail ? html`<span class="detail">${item.detail}</span>` : nothing}
                </span>
              </button>
              ${item.action
                ? html`<button type="button" class="action" aria-label=${item.action.aria} @click=${item.action.run}>
                    ${item.action.label}
                  </button>`
                : html`<ha-icon class="chevron" icon="mdi:chevron-right"></ha-icon>`}
            </li>`,
          )}
        </ul>
      </section>
    `;
  }

  static styles = css`
    :host {
      display: block;
    }
    ha-card {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      container-type: inline-size;
      font-variant-numeric: tabular-nums;
    }
    button {
      font: inherit;
      color: inherit;
      -webkit-tap-highlight-color: transparent;
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }

    .hero {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .badge {
      flex: none;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--tone-soft);
      color: var(--tone);
      --mdc-icon-size: 28px;
    }
    .titles {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .eyebrow {
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--secondary-text-color);
    }
    h2 {
      margin: 0;
      font-size: 22px;
      line-height: 28px;
      font-weight: 700;
      color: var(--primary-text-color);
    }
    .summary {
      font-size: 13px;
      color: var(--secondary-text-color);
    }

    section {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    h3 {
      margin: 0;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--secondary-text-color);
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    li {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 10px 8px 8px;
      border-radius: 14px;
      background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
    }
    li.problem {
      background: color-mix(in srgb, var(--c) 10%, transparent);
    }
    .row {
      all: unset;
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      border-radius: 10px;
    }
    .icon {
      flex: none;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--c-soft);
      color: var(--c);
      --mdc-icon-size: 19px;
    }
    .texts {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .line {
      display: flex;
      gap: 6px;
      align-items: baseline;
      min-width: 0;
      font-size: 14px;
      line-height: 19px;
    }
    .zone {
      flex: none;
      font-weight: 700;
      color: var(--primary-text-color);
    }
    .text {
      max-width: 100%;
      color: var(--primary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .detail {
      font-size: 12px;
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .chevron {
      flex: none;
      color: var(--secondary-text-color);
      --mdc-icon-size: 20px;
    }
    .action {
      flex: none;
      border: none;
      cursor: pointer;
      height: 30px;
      padding: 0 12px;
      border-radius: 15px;
      font-size: 13px;
      font-weight: 600;
      background: var(--c-soft);
      color: var(--c);
    }

    .kpis {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }
    .kpi {
      display: grid;
      grid-template-columns: auto 1fr;
      grid-template-rows: auto auto;
      column-gap: 8px;
      align-items: center;
      padding: 10px 12px;
      border-radius: 14px;
      background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
      min-width: 0;
      --mdc-icon-size: 20px;
    }
    .kpi ha-icon {
      grid-row: span 2;
      color: var(--secondary-text-color);
    }
    .kpi ha-icon.flame {
      color: ${unsafeCSS(LUNA.heat)};
    }
    .kpi ha-icon.water {
      color: var(--luna-humidity-color, var(--blue-color, #2196f3));
    }
    .kpi .value {
      font-size: 18px;
      line-height: 22px;
      font-weight: 700;
      color: var(--primary-text-color);
      white-space: nowrap;
    }
    .kpi .of {
      font-size: 13px;
      font-weight: 500;
      color: var(--secondary-text-color);
    }
    .kpi .label {
      font-size: 11px;
      line-height: 14px;
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    @container (max-width: 380px) {
      .kpi {
        grid-template-columns: 1fr;
        padding: 8px 10px;
      }
      .kpi ha-icon {
        display: none;
      }
      .line {
        flex-direction: column;
        gap: 0;
      }
      .text {
        white-space: normal;
      }
      .action {
        padding: 0 10px;
      }
    }
  `;
}
