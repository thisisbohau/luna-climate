/**
 * `luna-zone-dialog` — the zone's detail view.
 *
 * Opened by tapping a Luna card, or by the "Schedule & details" button on
 * the zone's device page. It lives directly under `document.body`, outside
 * any dashboard, so the device page can open it too. It follows Home
 * Assistant's live state by reading the `home-assistant` root element,
 * which is always there, rather than depending on whichever card opened it.
 *
 * Two tabs:
 * - Overview: the zone's numbers, quick actions, home/away, every device
 *   with its state, batteries and the zone's settings. Rows open Home
 *   Assistant's own dialog for that entity.
 * - Schedule: the week editor.
 */

import { LitElement, css, html, nothing, unsafeCSS as unsafe } from "lit";
import { state } from "lit/decorators.js";
import { LUNA, tint } from "./colors";
import { localize, type StringKey } from "./i18n";
import type { LunaScheduleEditor } from "./schedule-editor";
import type { DayType, HassEntity, HomeAssistant, ScheduleData, Schedules } from "./types";
import {
  formatHumidity,
  formatTemp,
  isBoosting,
  isLunaZone,
  readZone,
  zoneColor,
  zoneIcon,
  type ZoneSource,
} from "./zone";

export type DialogTab = "overview" | "schedule";

interface RootElement extends HTMLElement {
  hass?: HomeAssistant;
}

const SETTINGS: Array<{ key: string; label: StringKey }> = [
  { key: "zone_mode", label: "mode" },
  { key: "boost_offset", label: "boost_offset" },
  { key: "hysteresis", label: "hysteresis" },
  { key: "min_cycle", label: "min_cycle" },
];

interface BatteryItem {
  entity_id: string;
  device: string;
  level?: number;
  low: boolean | null;
}

const SOURCE_LABEL: Record<ZoneSource, StringKey> = {
  schedule: "schedule",
  manual: "manual",
  away: "away",
  boost: "boost",
  pause: "paused",
  none: "no_schedule",
};

function root(): RootElement | null {
  return document.querySelector("home-assistant") as RootElement | null;
}

export class LunaZoneDialog extends LitElement {
  @state() hass?: HomeAssistant;
  @state() private entityId?: string;
  @state() private tab: DialogTab = "overview";
  @state() private schedule?: ScheduleData;
  @state() private saving = false;
  @state() private error?: string;
  @state() private confirmClose = false;
  @state() private toast?: string;

  private hassTimer?: number;
  private tickTimer?: number;
  private toastTimer?: number;
  private restoreFocus?: Element | null;
  private bodyOverflow = "";

  open(entityId: string, tab: DialogTab = "overview", hass?: HomeAssistant): void {
    this.restoreFocus = document.activeElement;
    this.entityId = entityId;
    this.tab = tab;
    this.error = undefined;
    this.confirmClose = false;
    this.schedule = undefined;
    this.hass = hass ?? root()?.hass ?? this.hass;
    if (!this.isConnected) document.body.appendChild(this);
    this.bodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.clearInterval(this.hassTimer);
    this.hassTimer = window.setInterval(() => {
      const live = root()?.hass;
      if (live && live !== this.hass) this.hass = live;
    }, 1000);
    window.clearInterval(this.tickTimer);
    this.tickTimer = window.setInterval(() => this.requestUpdate(), 1000);
    void this.loadSchedule();
    void this.updateComplete.then(() => (this.renderRoot.querySelector(".dialog") as HTMLElement | null)?.focus());
  }

  close(force = false): void {
    const editor = this.editor;
    if (!force && editor?.dirty) {
      this.tab = "schedule";
      this.confirmClose = true;
      return;
    }
    window.clearInterval(this.hassTimer);
    window.clearInterval(this.tickTimer);
    window.clearTimeout(this.toastTimer);
    document.body.style.overflow = this.bodyOverflow;
    this.confirmClose = false;
    this.remove();
    (this.restoreFocus as HTMLElement | null)?.focus?.();
  }

  connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("keydown", this.onKey);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("keydown", this.onKey);
  }

  private readonly onKey = (ev: KeyboardEvent): void => {
    if (ev.key === "Escape") {
      ev.preventDefault();
      if (this.confirmClose) this.confirmClose = false;
      else this.close();
    }
  };

  private get editor(): LunaScheduleEditor | null {
    return this.renderRoot?.querySelector("luna-schedule-editor") as LunaScheduleEditor | null;
  }

  private get stateObj(): HassEntity | undefined {
    return this.entityId ? this.hass?.states[this.entityId] : undefined;
  }

  private L(key: StringKey, vars?: Record<string, string | number>) {
    return localize(this.hass, key, vars);
  }

  private async loadSchedule(): Promise<void> {
    const stateObj = this.stateObj;
    if (!this.hass || !stateObj || !isLunaZone(stateObj)) return;
    try {
      this.schedule = await this.hass.callWS<ScheduleData>({
        type: "luna_climate/schedule/get",
        zone_id: stateObj.attributes.luna_zone_id,
      });
    } catch (err) {
      this.error = String((err as { message?: string })?.message ?? err);
    }
  }

  private async onSave(ev: CustomEvent<{ schedules: Schedules }>): Promise<void> {
    const stateObj = this.stateObj;
    if (!this.hass || !stateObj) return;
    this.saving = true;
    this.error = undefined;
    try {
      this.schedule = await this.hass.callWS<ScheduleData>({
        type: "luna_climate/schedule/set",
        zone_id: stateObj.attributes.luna_zone_id,
        schedules: ev.detail.schedules,
      });
      this.showToast(this.L("saved"));
    } catch (err) {
      this.error = String((err as { message?: string })?.message ?? err);
    } finally {
      this.saving = false;
    }
  }

  /** One-time copy of this zone's schedules into other zones. */
  private async onCopy(ev: CustomEvent<{ zoneIds: string[]; schedules: Partial<Schedules> }>): Promise<void> {
    if (!this.hass) return;
    this.saving = true;
    this.error = undefined;
    let done = 0;
    try {
      for (const zoneId of ev.detail.zoneIds) {
        await this.hass.callWS({ type: "luna_climate/schedule/set", zone_id: zoneId, schedules: ev.detail.schedules });
        done += 1;
      }
      this.showToast(this.L("copied_n", { n: done }));
    } catch (err) {
      this.error = String((err as { message?: string })?.message ?? err);
    } finally {
      this.saving = false;
    }
  }

  private showToast(text: string): void {
    this.toast = text;
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => (this.toast = undefined), 2500);
  }

  private moreInfo(entityId: string): void {
    if (this.editor?.dirty) {
      this.tab = "schedule";
      this.confirmClose = true;
      return;
    }
    this.close(true);
    const target = root() ?? document.body;
    target.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }

  private async service(service: string, data: Record<string, unknown> = {}): Promise<void> {
    if (!this.hass || !this.entityId) return;
    await this.hass.callService("luna_climate", service, { entity_id: this.entityId, ...data });
  }

  private settingEntity(key: string): string | undefined {
    const entities = this.hass?.entities;
    const deviceId = this.entityId ? entities?.[this.entityId]?.device_id : undefined;
    if (!entities || !deviceId) return undefined;
    return Object.values(entities).find((e) => e.device_id === deviceId && e.translation_key === key)?.entity_id;
  }

  /** One of the integration's household-wide entities, by translation key. */
  private globalEntity(key: string): HassEntity | undefined {
    const entities = this.hass?.entities;
    if (!entities) return undefined;
    const id = Object.values(entities).find((e) => e.platform === "luna_climate" && e.translation_key === key)?.entity_id;
    return id ? this.hass!.states[id] : undefined;
  }

  private batteryState(): HassEntity | undefined {
    const id = this.settingEntity("zone_battery");
    return id ? this.hass!.states[id] : undefined;
  }

  private dayName(kind: DayType | undefined): string {
    return kind ? this.L(kind === "workday" ? "workday" : "free_day") : "–";
  }

  // -- rendering -----------------------------------------------------------

  protected render() {
    const hass = this.hass;
    const stateObj = this.stateObj;
    if (!hass || !this.entityId) return nothing;

    const valid = stateObj && isLunaZone(stateObj);
    const zone = valid ? readZone(stateObj) : undefined;
    const color = zone ? zoneColor(zone) : LUNA.off;
    const style = `--zone-color: ${color}; --zone-shape: ${tint(color, 20)}; --zone-soft: ${tint(color, 10)}; --zone-line: ${tint(color, 40)};`;

    return html`
      <div class="backdrop" @click=${() => this.close()}></div>
      <div class="dialog" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="title" style=${style}>
        <header>
          <span class="shape"><ha-icon .icon=${zone ? zoneIcon(zone) : "mdi:alert-circle-outline"}></ha-icon></span>
          <div class="titles">
            <h2 id="title">${zone?.name ?? this.entityId}</h2>
            ${zone
              ? html`<span class="sub"
                  >${this.L(SOURCE_LABEL[zone.source] ?? "schedule")} · ${formatTemp(zone.value, hass)}${stateObj?.attributes
                    .luna_day_type
                    ? ` · ${this.dayName(stateObj.attributes.luna_day_type)}`
                    : ""}</span
                >`
              : nothing}
          </div>
          <button type="button" class="close" aria-label=${this.L("close")} @click=${() => this.close()}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </header>

        <nav class="tabs" role="tablist">
          ${(["overview", "schedule"] as DialogTab[]).map(
            (t) => html`<button
              type="button"
              role="tab"
              class=${this.tab === t ? "active" : ""}
              aria-selected=${this.tab === t ? "true" : "false"}
              @click=${() => (this.tab = t)}
            >
              ${this.L(t === "overview" ? "overview" : "schedule")}
            </button>`,
          )}
        </nav>

        <div class="content">
          ${!zone
            ? html`<p class="error">${this.L("not_luna", { entity: this.entityId })}</p>`
            : this.tab === "overview"
              ? this.renderOverview(zone)
              : nothing}
          <luna-schedule-editor
            class=${zone && this.tab === "schedule" ? "" : "hidden"}
            .hass=${hass}
            .data=${this.schedule}
            .busy=${this.saving}
            .error=${this.error}
            .zoneId=${stateObj?.attributes.luna_zone_id}
            @schedule-save=${this.onSave}
            @schedule-copy=${this.onCopy}
          ></luna-schedule-editor>
        </div>

        ${this.confirmClose
          ? html`<div class="confirm" role="alertdialog" aria-live="assertive">
              <span>${this.L("unsaved")}</span>
              <div>
                <button type="button" class="chip" @click=${() => (this.confirmClose = false)}>${this.L("keep_editing")}</button>
                <button type="button" class="chip danger" @click=${() => this.close(true)}>${this.L("discard_close")}</button>
              </div>
            </div>`
          : nothing}
        ${this.toast ? html`<div class="toast" role="status">${this.toast}</div>` : nothing}
      </div>
    `;
  }

  /** The progress ring of the hero: the boost's remaining time while boosting, a full ring while heating. */
  private renderRing(zone: ReturnType<typeof readZone>, boosting: boolean) {
    const C = 276.5;
    let pct = 0;
    if (boosting && zone.boostEndsAt) {
      const total = zone.boostStartedAt ? zone.boostEndsAt - zone.boostStartedAt : 0;
      pct = total > 0 ? Math.max(0, Math.min(1, (zone.boostEndsAt - Date.now()) / total)) : 1;
    } else if (zone.heating) pct = 1;
    return html`<div class="ring">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="8"></circle>
        <circle
          class="arc"
          cx="50"
          cy="50"
          r="44"
          fill="none"
          stroke-width="8"
          stroke-linecap="round"
          stroke-dasharray=${`${(C * pct).toFixed(1)} ${C}`}
          style=${pct > 0 ? "" : "opacity:0"}
        ></circle>
      </svg>
      <div class="mid">
        <b>${zone.current !== undefined ? formatTemp(zone.current, this.hass) : "–"}</b>
        <span>${this.L("current")}</span>
      </div>
    </div>`;
  }

  private renderOverview(zone: ReturnType<typeof readZone>) {
    const hass = this.hass!;
    const L = this.L.bind(this);
    const boosting = isBoosting(zone);
    const left = boosting ? Math.max(0, zone.boostEndsAt! - Date.now()) : 0;
    const secs = Math.floor(left / 1000);
    const clock = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;
    const home = this.globalEntity("home");
    const away = this.globalEntity("away_temp");
    const dayType = this.globalEntity("day_type");
    const battery = this.batteryState();
    const batteries = (battery?.attributes.luna_batteries ?? []) as BatteryItem[];
    const lowCount = batteries.filter((b) => b.low).length;
    const attrs = this.stateObj?.attributes ?? {};
    const heatHours = attrs.luna_heating_average ?? attrs.luna_heating_today;

    const kv = (label: StringKey, value: string, icon: string, entity?: string) =>
      html`<button type="button" class="kv" ?disabled=${!entity} @click=${() => entity && this.moreInfo(entity)}>
        <span><ha-icon .icon=${icon}></ha-icon>${L(label)}</span>
        <b>${value}</b>
      </button>`;

    const status = zone.value === "off" ? L("off") : zone.heating ? L("heating") : L("idle");

    return html`
      <section class="hero">
        ${this.renderRing(zone, boosting)}
        <div class="big">
          <b>${L("target")} ${formatTemp(zone.value, hass)}</b>
          <span>${status} · ${L(SOURCE_LABEL[zone.source] ?? "schedule")}</span>
          ${boosting ? html`<span>${L("boost")} · ${clock}</span>` : zone.precomfort ? html`<span>${L("precomfort")}</span>` : nothing}
        </div>
      </section>

      <section>
        <h3>${L("details")}</h3>
        <div class="grid">
          ${zone.humidity !== undefined ? kv("humidity", formatHumidity(zone.humidity, hass), "mdi:water-percent") : nothing}
          ${heatHours != null
            ? kv(
                attrs.luna_heating_average != null ? "heating_avg" : "heating_today_short",
                `${Number(heatHours).toLocaleString(hass.locale?.language ?? "en", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} h`,
                "mdi:fire-circle",
              )
            : nothing}
          ${dayType ? kv("day_type", this.dayName(dayType.state as DayType), "mdi:calendar-week", dayType.entity_id) : nothing}
        </div>
      </section>

      <section>
        <h3>${L("boost")}</h3>
        ${boosting
          ? html`<div class="plan">
              <ha-icon icon="mdi:fire"></ha-icon>
              <span class="t"><b>${L("boost")} · ${clock}</b><span>${L("target")} ${formatTemp(zone.value, hass)}</span></span>
              <button type="button" class="chip" @click=${() => this.service("cancel_boost")}>${L("cancel")}</button>
            </div>`
          : html`<div class="grid">
              ${[30, 60].map(
                (d) => html`<button type="button" class="pre" @click=${() => this.service("boost", { duration: d })}>
                  <ha-icon icon="mdi:fire"></ha-icon><b>${L("boost_for", { min: d })}</b>
                </button>`,
              )}
            </div>`}
        ${zone.source === "manual"
          ? html`<div class="rows gap">
              <button type="button" class="row" @click=${() => this.service("resume_schedule")}>
                <ha-icon icon="mdi:calendar-clock"></ha-icon><span class="name">${L("manual_paused")}</span><span class="go">${L("resume")}</span>
              </button>
            </div>`
          : nothing}
      </section>

      <section>
        <h3>${L("home")}</h3>
        <div class="rows">
          ${home
            ? html`<button type="button" class="row" @click=${() => this.moreInfo(home.entity_id)}>
                <ha-icon .icon=${home.state === "on" ? "mdi:home-account" : "mdi:home-export-outline"}></ha-icon>
                <span class="name">${home.state === "on" ? L("home") : L("everyone_away")}</span>
                <span class="state">${attrs.luna_away_enabled === false ? L("not_following_away") : L("follows_away")}</span>
              </button>`
            : html`<div class="row static"><span class="name">${L("none")}</span></div>`}
          ${away
            ? html`<button type="button" class="row" @click=${() => this.moreInfo(away.entity_id)}>
                <ha-icon icon="mdi:thermometer-low"></ha-icon>
                <span class="name">${L("away_temp")}</span>
                <span class="state">${formatTemp(Number(away.state), hass)}</span>
                <ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>
              </button>`
            : nothing}
          ${dayType
            ? html`<button type="button" class="row" @click=${() => this.moreInfo(dayType.entity_id)}>
                <ha-icon icon="mdi:calendar-week"></ha-icon>
                <span class="name">${L("day_type")}</span>
                <span class="state">
                  ${L("day_types", {
                    today: this.dayName(dayType.state as DayType),
                    tomorrow: this.dayName(dayType.attributes.luna_tomorrow),
                  })}${dayType.attributes.luna_from_entity === false ? html` <span class="muted">(${L("by_weekday")})</span>` : nothing}
                </span>
              </button>`
            : nothing}
        </div>
      </section>

      ${this.renderDevices(L("thermostats_title"), zone.thermostats)}
      ${this.renderDevices(L("sensors_title"), (attrs.luna_temp_sensors as string[]) ?? [])}
      ${this.renderDevices(L("linked_title"), zone.linkedDevices)}

      ${batteries.length
        ? html`<section>
            <h3>
              ${L("batteries")}
              <span class="status ${lowCount ? "low" : "ok"}">
                <ha-icon .icon=${lowCount ? "mdi:battery-alert-variant-outline" : "mdi:battery-check"}></ha-icon>
                ${lowCount ? L("batteries_low", { count: lowCount }) : L("battery_ok")}
              </span>
            </h3>
            <div class="rows">
              ${batteries.map((b) => {
                const text =
                  b.low === null ? L("unavailable") : b.level !== undefined ? `${Math.round(b.level)}%` : b.low ? L("battery_low") : "OK";
                return html`<button type="button" class="row" @click=${() => this.moreInfo(b.entity_id)}>
                  <ha-icon
                    class=${b.low ? "battery-low" : b.low === false ? "battery-ok" : ""}
                    .icon=${b.low ? "mdi:battery-alert-variant-outline" : b.low === false ? "mdi:battery" : "mdi:battery-unknown"}
                  ></ha-icon>
                  <span class="name">${b.device}</span>
                  <span class="state ${b.low ? "warn" : ""}">${text}</span>
                </button>`;
              })}
            </div>
          </section>`
        : nothing}

      <section>
        <h3>${L("settings")}</h3>
        <div class="rows">
          ${SETTINGS.map(({ key, label }) => {
            const id = this.settingEntity(key);
            const s = id ? hass.states[id] : undefined;
            if (!id || !s) return nothing;
            return html`<button type="button" class="row" @click=${() => this.moreInfo(id)}>
              <span class="name">${L(label)}</span>
              <span class="state">${hass.formatEntityState ? hass.formatEntityState(s) : s.state}</span>
              <ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>
            </button>`;
          })}
        </div>
      </section>

      <button type="button" class="more" @click=${() => this.moreInfo(this.entityId!)}>
        ${L("open_in_ha")} <ha-icon icon="mdi:open-in-new"></ha-icon>
      </button>
    `;
  }

  private renderDevices(title: string, ids: string[]) {
    if (!ids.length) return nothing;
    const hass = this.hass!;
    return html`<section>
      <h3>${title}</h3>
      <div class="rows">
        ${ids.map((id) => {
          const s = hass.states[id];
          const name = String(s?.attributes.friendly_name ?? id);
          let text: string = s ? (hass.formatEntityState ? hass.formatEntityState(s) : s.state) : this.L("unavailable");
          if (s && id.startsWith("climate.")) {
            const parts = [text];
            if (typeof s.attributes.temperature === "number") parts.push(`→ ${formatTemp(s.attributes.temperature, hass)}`);
            if (typeof s.attributes.current_temperature === "number") parts.push(`${this.L("now")} ${formatTemp(s.attributes.current_temperature, hass)}`);
            text = parts.join(" · ");
          }
          const ignored = (this.stateObj?.attributes.luna_unresponsive ?? {})[id];
          return html`<button type="button" class="row" @click=${() => this.moreInfo(id)}>
            ${s ? html`<ha-state-icon .hass=${hass} .stateObj=${s}></ha-state-icon>` : html`<ha-icon icon="mdi:help-circle-outline"></ha-icon>`}
            <span class="name">
              ${name}
              ${ignored !== undefined
                ? html`<span class="ignored">
                    <ha-icon icon="mdi:alert-outline"></ha-icon>${this.L("not_taking", { value: formatTemp(ignored, hass) })}
                  </span>`
                : nothing}
            </span>
            <span class="state">${text}</span>
          </button>`;
        })}
      </div>
    </section>`;
  }

  static styles = css`
    /* Same look and behaviour as Luna's appliance dialogs: dark sheet, centred on wide screens,
       a bottom sheet on phones, the whole thing scrolls inside, tap outside or Escape closes. */
    :host {
      --fg: var(--luna-fg, #f3ede6);
      --fg2: var(--luna-fg2, rgba(243, 237, 230, 0.58));
      --card: rgba(255, 255, 255, 0.04);
      --line: rgba(255, 255, 255, 0.06);
      --primary-text-color: var(--fg);
      --secondary-text-color: var(--fg2);
      --luna-soft: var(--card);
      position: fixed;
      inset: 0;
      z-index: 1000;
      display: grid;
      place-items: center;
      padding: 24px;
      font-family: var(--ha-font-family-body, -apple-system, system-ui, sans-serif);
      color: var(--fg);
    }
    .backdrop {
      position: absolute;
      inset: 0;
      background: rgba(8, 6, 5, 0.6);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      animation: fade 160ms ease-out;
    }
    .dialog {
      position: relative;
      box-sizing: border-box;
      width: min(560px, 100%);
      /* Fixed, so switching tabs doesn't make the sheet jump. */
      height: min(820px, calc(100vh - 48px));
      height: min(820px, calc(100dvh - 48px));
      outline: none;
      display: flex;
      flex-direction: column;
      border-radius: 30px;
      background: var(--luna-dialog-bg, #1a1411);
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.5);
      overflow: hidden;
      animation: fade 160ms ease-out;
    }
    @keyframes fade {
      from {
        opacity: 0;
      }
    }
    @keyframes up {
      from {
        transform: translateY(40px);
        opacity: 0;
      }
    }
    @media (max-width: 700px) {
      :host {
        padding: 0;
        place-items: end stretch;
      }
      .dialog {
        width: 100%;
        height: 92vh;
        height: 92dvh;
        border-radius: 28px 28px 0 0;
        border-bottom: none;
        animation: up 200ms ease-out;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .backdrop,
      .dialog {
        animation: none;
      }
    }
    button {
      font: inherit;
      color: inherit;
      -webkit-tap-highlight-color: transparent;
    }
    button:focus-visible {
      outline: 2px solid rgba(255, 255, 255, 0.5);
      outline-offset: 2px;
    }
    ha-icon,
    ha-state-icon {
      --mdc-icon-size: 20px;
    }

    header {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 22px 22px 0;
    }
    @media (max-width: 700px) {
      header {
        padding: 18px 16px 0;
      }
    }
    .shape {
      flex: none;
      width: 46px;
      height: 46px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: var(--zone-shape);
      color: var(--zone-color);
      --mdc-icon-size: 24px;
    }
    .titles {
      flex: 1;
      min-width: 0;
      display: grid;
      gap: 2px;
    }
    h2 {
      margin: 0;
      font: 400 24px/1.15 "Iowan Old Style", "New York", ui-serif, Georgia, serif;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .sub {
      font-size: 13px;
      color: var(--fg2);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .close {
      all: unset;
      flex: none;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      cursor: pointer;
      background: rgba(255, 255, 255, 0.07);
    }
    .close:focus-visible {
      outline: 2px solid rgba(255, 255, 255, 0.5);
    }

    /* Segmented control, like the Luna tab bar. */
    .tabs {
      display: flex;
      gap: 4px;
      margin: 16px 22px 0;
      padding: 4px;
      border-radius: 999px;
      background: var(--card);
      border: 1px solid var(--line);
    }
    @media (max-width: 700px) {
      .tabs {
        margin: 14px 16px 0;
      }
    }
    .tabs button {
      all: unset;
      flex: 1;
      height: 34px;
      border-radius: 999px;
      text-align: center;
      line-height: 34px;
      font-size: 13.5px;
      font-weight: 600;
      color: var(--fg2);
      cursor: pointer;
      transition: background 0.15s, color 0.15s;
    }
    .tabs button.active {
      color: var(--fg);
      background: rgba(255, 255, 255, 0.1);
    }
    .tabs button:focus-visible {
      outline: 2px solid rgba(255, 255, 255, 0.5);
      outline-offset: -2px;
    }

    .content {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      overscroll-behavior: contain;
      -webkit-overflow-scrolling: touch;
      padding: 20px 22px 24px;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    @media (max-width: 700px) {
      .content {
        padding: 18px 16px calc(24px + env(safe-area-inset-bottom));
      }
    }
    .hidden {
      display: none !important;
    }

    h3 {
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 0 0 8px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--fg2);
    }

    /* Hero: ring with the room temperature, target and status beside it. */
    .hero {
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 16px;
      border-radius: 22px;
      background: var(--card);
      border: 1px solid var(--line);
    }
    .ring {
      position: relative;
      width: 108px;
      height: 108px;
      flex: none;
    }
    .ring svg {
      width: 100%;
      height: 100%;
      transform: rotate(-90deg);
    }
    .ring .arc {
      stroke: var(--zone-color);
      transition: stroke-dasharray 0.4s;
    }
    .ring .mid {
      position: absolute;
      inset: 0;
      display: grid;
      place-content: center;
      text-align: center;
      gap: 1px;
    }
    .ring .mid b {
      font-size: 24px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .ring .mid span {
      font-size: 11px;
      color: var(--fg2);
    }
    .big {
      display: grid;
      gap: 4px;
      min-width: 0;
    }
    .big b {
      font-size: 22px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .big span {
      font-size: 14px;
      color: var(--fg2);
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }
    .kv {
      all: unset;
      box-sizing: border-box;
      cursor: pointer;
      display: grid;
      gap: 3px;
      padding: 11px 12px;
      border-radius: 16px;
      background: var(--card);
      border: 1px solid var(--line);
      min-width: 0;
    }
    .kv[disabled] {
      cursor: default;
    }
    .kv span {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: var(--fg2);
      --mdc-icon-size: 15px;
    }
    .kv b {
      font-size: 15px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      font-variant-numeric: tabular-nums;
    }

    .pre {
      all: unset;
      box-sizing: border-box;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 52px;
      padding: 12px 14px;
      border-radius: 18px;
      background: var(--card);
      border: 1.5px solid rgba(255, 255, 255, 0.08);
      min-width: 0;
    }
    .pre ha-icon {
      color: ${unsafe(LUNA.boost)};
    }
    .pre b {
      font-size: 15px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .plan {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px;
      border-radius: 18px;
      background: color-mix(in srgb, ${unsafe(LUNA.boost)} 10%, transparent);
      border: 1.5px solid color-mix(in srgb, ${unsafe(LUNA.boost)} 40%, transparent);
    }
    .plan > ha-icon {
      --mdc-icon-size: 22px;
      color: ${unsafe(LUNA.boost)};
    }
    .plan .t {
      flex: 1;
      display: grid;
      gap: 3px;
      min-width: 0;
    }
    .plan .t b {
      font-size: 15px;
      font-variant-numeric: tabular-nums;
    }
    .plan .t span {
      font-size: 13px;
      color: var(--fg2);
    }
    .chip {
      all: unset;
      flex: none;
      cursor: pointer;
      height: 34px;
      padding: 0 12px;
      border-radius: 17px;
      font-size: 13px;
      font-weight: 600;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    .chip.danger {
      background: #ff7a6b;
      border-color: transparent;
      color: #1a0f07;
    }

    .rows {
      display: flex;
      flex-direction: column;
      border-radius: 18px;
      background: var(--card);
      border: 1px solid var(--line);
      overflow: hidden;
    }
    .rows.gap {
      margin-top: 8px;
    }
    .row {
      all: unset;
      box-sizing: border-box;
      width: 100%;
      min-height: 52px;
      padding: 12px 14px;
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
    }
    .row + .row {
      border-top: 1px solid var(--line);
    }
    .row:focus-visible {
      outline: 2px solid rgba(255, 255, 255, 0.5);
      outline-offset: -2px;
    }
    .row.static {
      cursor: default;
    }
    .row > ha-icon,
    .row > ha-state-icon {
      flex: none;
      color: var(--fg2);
    }
    .row .name {
      flex: 1;
      min-width: 0;
      font-size: 14.5px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .row .state {
      font-size: 13.5px;
      color: var(--fg2);
      text-align: right;
      font-variant-numeric: tabular-nums;
    }
    .row .go {
      font-size: 13px;
      font-weight: 600;
      color: var(--zone-color);
    }
    .row .ignored {
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 2px;
      font-size: 12px;
      font-weight: 600;
      white-space: normal;
      color: ${unsafe(LUNA.batteryLow)};
      --mdc-icon-size: 14px;
    }
    .row .state.warn {
      color: ${unsafe(LUNA.batteryLow)};
      font-weight: 600;
    }
    .row > ha-icon.battery-ok {
      color: ${unsafe(LUNA.batteryOk)};
    }
    .row > ha-icon.battery-low {
      color: ${unsafe(LUNA.batteryLow)};
    }
    .row .state .muted {
      opacity: 0.7;
    }
    .row .chev {
      --mdc-icon-size: 18px;
    }
    .status {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      height: 22px;
      padding: 0 8px 0 6px;
      border-radius: 11px;
      font-size: 11.5px;
      letter-spacing: 0;
      text-transform: none;
      --mdc-icon-size: 14px;
    }
    .status.ok {
      color: ${unsafe(LUNA.batteryOk)};
      background: color-mix(in srgb, ${unsafe(LUNA.batteryOk)} 14%, transparent);
    }
    .status.low {
      color: ${unsafe(LUNA.batteryLow)};
      background: color-mix(in srgb, ${unsafe(LUNA.batteryLow)} 16%, transparent);
    }
    .more {
      all: unset;
      align-self: center;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 10px;
      font-size: 13px;
      color: var(--fg2);
      cursor: pointer;
      --mdc-icon-size: 15px;
    }
    .error {
      color: #ff7a6b;
    }

    .confirm {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      margin: 0 16px calc(16px + env(safe-area-inset-bottom));
      padding: 12px 14px;
      border-radius: 18px;
      background: rgba(255, 122, 107, 0.1);
      border: 1px solid rgba(255, 122, 107, 0.35);
      font-size: 14px;
    }
    .confirm div {
      display: flex;
      gap: 8px;
    }
    .toast {
      position: absolute;
      left: 50%;
      bottom: calc(24px + env(safe-area-inset-bottom));
      transform: translateX(-50%);
      padding: 10px 16px;
      border-radius: 999px;
      background: #f3ede6;
      color: #1a1411;
      font-size: 14px;
      font-weight: 600;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    }
  `;
}

let instance: LunaZoneDialog | undefined;

/** Open the detail view for a Luna zone's climate entity. */
export function openZoneDialog(entityId: string, tab: DialogTab = "overview", hass?: HomeAssistant): void {
  if (!customElements.get("luna-zone-dialog")) return;
  instance ??= document.createElement("luna-zone-dialog") as LunaZoneDialog;
  instance.open(entityId, tab, hass);
}
