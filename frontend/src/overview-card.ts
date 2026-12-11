/**
 * `custom:luna-overview-card` — every zone on one full-width card.
 *
 * - A line chart of each zone's measured temperature over the last hours,
 *   drawn against the time of day. Hovering (or arrow keys) shows every
 *   zone's value at that moment. Tapping a zone brings its line forward and
 *   adds its target (dashed) and the stretches it heated (shaded).
 * - Below, one row per zone: now / target / humidity / average heating
 *   hours per day, and the zone's schedule strip for today. The rows are
 *   also the chart's legend and the table view of its latest values.
 *
 * Data comes from the integration's own compact history
 * (`luna_climate/history`: a sample per zone every five minutes), not the
 * recorder, so the card stays light however many zones there are.
 *
 *   type: custom:luna-overview-card
 *   title: Climate          # optional
 *   hours: 24               # optional: 12, 24 or 48
 *   entities: [...]         # optional: which zones, default all
 *   show_zones: false       # optional: a compact legend instead of the
 *                           # zone rows, when zone cards sit next to it
 */

import { LitElement, css, html, nothing, svg, unsafeCSS, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { LUNA } from "./colors";
import { localize, type StringKey } from "./i18n";
import { renderScheduleStrip, scheduleStripStyles } from "./schedule-strip";
import type { HomeAssistant, LovelaceCardConfig, ScheduleData } from "./types";
import { formatHumidity, formatTemp, isLunaZone, readZone, type ZoneView } from "./zone";
import { openZoneDialog } from "./zone-dialog";

export interface OverviewCardConfig extends LovelaceCardConfig {
  title?: string;
  hours?: number;
  entities?: string[];
  show_zones?: boolean;
}

/** `[unix seconds, temperature, target, heating]` */
type Sample = [number, number | null, number | null, number];

interface ZoneHistory {
  zone_id: string;
  name: string;
  samples: Sample[];
  heating: { today: number; average: number | null; days: Record<string, number | null> };
}

interface HistoryData {
  step: number;
  now: number;
  zones: ZoneHistory[];
}

/**
 * Categorical series colours, fixed order, validated for colour-vision
 * deficiencies against Home Assistant's light (#fff) and dark (#1c1c1c)
 * card backgrounds. A zone keeps its colour by its place in the
 * integration's zone list, never by rank. Past eight zones, lines are
 * neutral; the rows still name them.
 */
const SERIES_LIGHT = ["#2a78d6", "#eb6834", "#1baf7a", "#eda100", "#e87ba4", "#008300", "#4a3aa7", "#e34948"];
const SERIES_DARK = ["#3987e5", "#d95926", "#199e70", "#c98500", "#d55181", "#008300", "#9085e9", "#e66767"];
const NEUTRAL = "var(--secondary-text-color)";

const RANGES = [12, 24, 48];
const CHART_HEIGHT = 208;
const PAD = { top: 12, right: 14, bottom: 26, left: 36 };
const REFRESH_MS = 5 * 60 * 1000;

interface Row {
  zone: ZoneView;
  history?: ZoneHistory;
  color: string;
}

export class LunaOverviewCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private config?: OverviewCardConfig;
  @state() private data?: HistoryData;
  @state() private hours = 24;
  @state() private focused?: string;
  @state() private hover?: number;
  @state() private width = 640;
  @state() private schedules: Record<string, ScheduleData> = {};
  @state() private error?: string;

  private resize?: ResizeObserver;
  private refreshTimer?: number;
  private scheduleKeys: Record<string, string> = {};
  private loading = false;

  setConfig(config: OverviewCardConfig): void {
    this.config = { ...config };
    this.hours = RANGES.includes(Number(config.hours)) ? Number(config.hours) : 24;
  }

  static getStubConfig(): OverviewCardConfig {
    return { type: "custom:luna-overview-card" };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        {
          name: "hours",
          selector: {
            select: {
              mode: "dropdown",
              options: RANGES.map((h) => ({ value: String(h), label: `${h} h` })),
            },
          },
        },
        {
          name: "entities",
          selector: { entity: { multiple: true, filter: { integration: "luna_climate", domain: "climate" } } },
        },
        { name: "show_zones", selector: { boolean: {} } },
      ],
      computeLabel: (s: { name: string }) =>
        ({ title: "Title", hours: "Time range", entities: "Zones (empty: all)", show_zones: "Zone rows (off: legend only)" })[s.name] ??
        s.name,
    };
  }

  getGridOptions() {
    return { columns: "full", min_columns: 12 };
  }

  getCardSize(): number {
    return 5 + this.rows().length * 2;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.refreshTimer = window.setInterval(() => void this.load(), REFRESH_MS);
    if (this.hasUpdated) this.observe();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this.refreshTimer);
    this.resize?.disconnect();
    this.resize = undefined;
  }

  protected firstUpdated(): void {
    this.observe();
  }

  private observe(): void {
    const el = this.renderRoot.querySelector(".chart");
    if (!el || typeof ResizeObserver === "undefined") return;
    this.resize?.disconnect();
    this.resize = new ResizeObserver(([entry]) => {
      const w = Math.round(entry.contentRect.width);
      if (w > 0 && w !== this.width) this.width = w;
    });
    this.resize.observe(el);
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    if (!this.hass) return;
    if (!this.data && !this.loading) void this.load();
    this.refreshSchedules();
    if (!this.resize) this.observe();
  }

  private L(key: StringKey, vars?: Record<string, string | number>) {
    return localize(this.hass, key, vars);
  }

  private async load(): Promise<void> {
    if (!this.hass || this.loading) return;
    this.loading = true;
    try {
      this.data = await this.hass.callWS<HistoryData>({ type: "luna_climate/history", hours: this.hours });
      this.error = undefined;
    } catch (err) {
      this.error = String((err as { message?: string })?.message ?? err);
    } finally {
      this.loading = false;
    }
  }

  /** Fetch each zone's schedule when its block or day type changes. */
  private refreshSchedules(): void {
    const hass = this.hass!;
    for (const row of this.rows()) {
      const attrs = hass.states[row.zone.entityId]?.attributes ?? {};
      const key = `${attrs.luna_block_start ?? ""}|${attrs.luna_day_type ?? ""}|${Math.floor(Date.now() / 600000)}`;
      if (this.scheduleKeys[row.zone.zoneId] === key) continue;
      this.scheduleKeys[row.zone.zoneId] = key;
      hass
        .callWS<ScheduleData>({ type: "luna_climate/schedule/get", zone_id: row.zone.zoneId })
        .then((data) => (this.schedules = { ...this.schedules, [row.zone.zoneId]: data }))
        .catch(() => undefined);
    }
  }

  private setRange(hours: number): void {
    if (hours === this.hours) return;
    this.hours = hours;
    this.hover = undefined;
    void this.load();
  }

  // -- data --------------------------------------------------------------

  private get dark(): boolean {
    const themes = (this.hass as unknown as { themes?: { darkMode?: boolean } })?.themes;
    return Boolean(themes?.darkMode);
  }

  /** Zones in the integration's order, each with its colour and history. */
  private rows(): Row[] {
    const hass = this.hass;
    if (!hass) return [];
    const palette = this.dark ? SERIES_DARK : SERIES_LIGHT;
    const zones = Object.values(hass.states)
      .filter((s) => isLunaZone(s))
      .map((s) => readZone(s));
    const order = this.data?.zones.map((z) => z.zone_id) ?? [];
    zones.sort((a, b) => {
      const ia = order.indexOf(a.zoneId);
      const ib = order.indexOf(b.zoneId);
      return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib) || a.name.localeCompare(b.name);
    });
    const wanted = this.config?.entities?.length ? new Set(this.config.entities) : undefined;
    return zones
      .map((zone, index) => ({
        zone,
        history: this.data?.zones.find((z) => z.zone_id === zone.zoneId),
        color: index < palette.length ? palette[index] : NEUTRAL,
      }))
      .filter((row) => !wanted || wanted.has(row.zone.entityId));
  }

  // -- rendering -----------------------------------------------------------

  protected render() {
    if (!this.hass || !this.config) return nothing;
    const rows = this.rows();
    const heating = rows.filter((r) => r.zone.heating).length;
    const dayState = Object.values(this.hass.states).find(
      (s) => s.entity_id.startsWith("sensor.") && s.attributes.luna_tomorrow !== undefined,
    );
    const home = Object.values(this.hass.states).find(
      (s) => s.entity_id.startsWith("binary_sensor.") && s.attributes.luna_presence_entities !== undefined,
    );
    const summary: string[] = [this.L("heating_of", { n: heating, total: rows.length })];
    if (dayState) summary.push(this.L(dayState.state === "free" ? "free_day" : "workday"));
    if (home) summary.push(home.state === "on" ? this.L("home") : this.L("everyone_away"));

    return html`
      <ha-card>
        <div class="head">
          <div class="titles">
            <h2>${this.config.title ?? this.L("overview_title")}</h2>
            <span class="summary">
              ${heating ? html`<ha-icon class="flame" icon="mdi:fire"></ha-icon>` : nothing}${summary.join(" · ")}
            </span>
          </div>
          <div class="range" role="group" aria-label=${this.L("time_range")}>
            ${RANGES.map(
              (h) => html`<button
                type="button"
                class=${h === this.hours ? "active" : ""}
                aria-pressed=${h === this.hours ? "true" : "false"}
                @click=${() => this.setRange(h)}
              >
                ${h} h
              </button>`,
            )}
          </div>
        </div>

        <div class="chart">${this.renderChart(rows)}</div>

        ${this.config.show_zones === false
          ? html`<div class="legend" role="list">${rows.map((row) => this.renderLegend(row))}</div>`
          : html`<div class="zones" role="list">${rows.map((row) => this.renderRow(row))}</div>`}
      </ha-card>
    `;
  }

  private renderChart(rows: Row[]) {
    const hass = this.hass!;
    const W = Math.max(280, this.width);
    const H = CHART_HEIGHT;
    const plotW = W - PAD.left - PAD.right;
    const plotH = H - PAD.top - PAD.bottom;
    const t1 = Date.now() / 1000;
    const t0 = t1 - this.hours * 3600;
    const step = this.data?.step ?? 300;
    const x = (t: number) => PAD.left + ((t - t0) / (t1 - t0)) * plotW;

    // Each zone's points, with the live reading appended so lines reach "now".
    const series = rows.map((row) => {
      const points: Array<[number, number | null]> = (row.history?.samples ?? [])
        .filter((s) => s[0] >= t0 - step)
        .map((s) => [s[0], s[1]]);
      if (row.zone.current !== undefined) points.push([t1, row.zone.current]);
      return { row, points };
    });

    const values = series.flatMap((s) => s.points.map((p) => p[1]).filter((v): v is number => v !== null));
    if (this.error) return html`<div class="empty">${this.error}</div>`;
    if (values.length < 2) return html`<div class="empty" style=${`height:${H}px`}>${this.L("no_history")}</div>`;

    let lo = Math.floor(Math.min(...values) - 0.5);
    let hi = Math.ceil(Math.max(...values) + 0.5);
    if (hi - lo < 4) {
      const mid = (hi + lo) / 2;
      lo = Math.floor(mid - 2);
      hi = Math.ceil(mid + 2);
    }
    const span = hi - lo;
    const tickStep = span <= 6 ? 1 : span <= 12 ? 2 : 5;
    const y = (v: number) => PAD.top + (1 - (v - lo) / span) * plotH;

    const pathOf = (points: Array<[number, number | null]>) => {
      let d = "";
      let prev: number | undefined;
      for (const [t, v] of points) {
        if (v === null) {
          prev = undefined;
          continue;
        }
        const gap = prev === undefined || t - prev > step * 2.5;
        d += `${gap ? "M" : "L"}${x(t).toFixed(1)},${y(v).toFixed(1)}`;
        prev = t;
      }
      return d;
    };

    // Clock ticks in Home Assistant's time zone.
    const tz = hass.config.time_zone;
    const lang = hass.locale?.language ?? "en";
    const hourFmt = new Intl.DateTimeFormat(lang, { timeZone: tz, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    const dayFmt = new Intl.DateTimeFormat(lang, { timeZone: tz, weekday: "short" });
    // About one label per 52 px, on clock hours that divide the day evenly.
    const wanted = (this.hours * 52) / plotW;
    const every = [1, 2, 3, 4, 6, 12, 24].find((h) => h >= wanted) ?? 24;
    const ticks: Array<{ t: number; label: string; midnight: boolean }> = [];
    for (let t = Math.ceil(t0 / 3600) * 3600; t <= t1; t += 3600) {
      const label = hourFmt.format(new Date(t * 1000));
      const hour = Number(label.slice(0, 2));
      if (hour % every !== 0) continue;
      const midnight = hour === 0;
      ticks.push({ t, label: midnight ? dayFmt.format(new Date(t * 1000)) : label, midnight });
    }

    const focus = series.find((s) => s.row.zone.zoneId === this.focused);
    const yTicks: number[] = [];
    for (let v = Math.ceil(lo / tickStep) * tickStep; v <= hi; v += tickStep) yTicks.push(v);

    // Hover: the sample time nearest the pointer.
    let hoverBlock: unknown = nothing;
    if (this.hover !== undefined) {
      const t = this.hover;
      const hx = x(t);
      const readings = series
        .map((s) => ({ s, v: valueAt(s.points, t, step) }))
        .filter((r): r is { s: (typeof series)[number]; v: number } => r.v !== null)
        .sort((a, b) => b.v - a.v);
      const left = hx > PAD.left + plotW / 2;
      hoverBlock = html`
        <div
          class="tooltip ${left ? "left" : ""}"
          style=${`left:${hx}px`}
          role="status"
        >
          <div class="tt-time">${hourFmt.format(new Date(t * 1000))}</div>
          ${readings.map(
            (r) => html`<div class="tt-row">
              <svg class="tt-key" viewBox="0 0 14 4" aria-hidden="true"><line x1="1" y1="2" x2="13" y2="2" stroke=${r.s.row.color} stroke-width="2.5" stroke-linecap="round"></line></svg>
              <strong>${formatTemp(r.v, hass)}</strong>
              <span>${r.s.row.zone.name}</span>
            </div>`,
          )}
        </div>
      `;
    }

    return html`
      <svg
        class="plot"
        width=${W}
        height=${H}
        viewBox=${`0 0 ${W} ${H}`}
        tabindex="0"
        role="img"
        aria-label=${this.L("chart_aria", { hours: this.hours })}
        @pointermove=${(ev: PointerEvent) => this.onPointer(ev, t0, t1, plotW, step)}
        @pointerleave=${() => (this.hover = undefined)}
        @keydown=${(ev: KeyboardEvent) => this.onKey(ev, t0, t1, step)}
        @blur=${() => (this.hover = undefined)}
      >
        <defs>
          <clipPath id="plot-clip">
            <rect x=${PAD.left} y=${PAD.top - 6} width=${plotW + 8} height=${plotH + 12}></rect>
          </clipPath>
        </defs>

        ${yTicks.map(
          (v) => svg`
            <line class="grid" x1=${PAD.left} x2=${PAD.left + plotW} y1=${y(v)} y2=${y(v)}></line>
            <text class="ylabel" x=${PAD.left - 8} y=${y(v) + 4}>${v}°</text>`,
        )}
        ${ticks.map(
          (tk) => svg`
            ${tk.midnight ? svg`<line class="midnight" x1=${x(tk.t)} x2=${x(tk.t)} y1=${PAD.top} y2=${PAD.top + plotH}></line>` : nothing}
            <text class="xlabel ${tk.midnight ? "day" : ""}" x=${x(tk.t)} y=${H - 8}>${tk.label}</text>`,
        )}

        <g clip-path="url(#plot-clip)">
          ${focus ? this.renderFocus(focus.row, t0, step, x, y, plotH) : nothing}
          ${series.map(
            (s) => svg`<path
              class="line ${this.focused && this.focused !== s.row.zone.zoneId ? "dim" : ""} ${this.focused === s.row.zone.zoneId ? "focus" : ""}"
              d=${pathOf(s.points)}
              stroke=${s.row.color}
            ></path>`,
          )}
          ${series.map((s) => {
            const last = [...s.points].reverse().find((p) => p[1] !== null);
            if (!last || (this.focused && this.focused !== s.row.zone.zoneId)) return nothing;
            return svg`<circle class="end" cx=${x(last[0])} cy=${y(last[1]!)} r="4" fill=${s.row.color}></circle>`;
          })}
        </g>

        ${this.hover !== undefined
          ? svg`
            <line class="crosshair" x1=${x(this.hover)} x2=${x(this.hover)} y1=${PAD.top} y2=${PAD.top + plotH}></line>
            ${series.map((s) => {
              const v = valueAt(s.points, this.hover!, step);
              if (v === null || (this.focused && this.focused !== s.row.zone.zoneId)) return nothing;
              return svg`<circle class="dot" cx=${x(this.hover!)} cy=${y(v)} r="4.5" fill=${s.row.color}></circle>`;
            })}`
          : nothing}
      </svg>
      ${hoverBlock}
    `;
  }

  /** Target (dashed, stepped) and heating stretches for the focused zone. */
  private renderFocus(
    row: Row,
    t0: number,
    step: number,
    x: (t: number) => number,
    y: (v: number) => number,
    plotH: number,
  ) {
    const samples = (row.history?.samples ?? []).filter((s) => s[0] >= t0 - step);
    let target = "";
    let prevT: number | null = null;
    for (const [t, , tgt] of samples) {
      if (tgt === null) {
        prevT = null;
        continue;
      }
      const v = Math.min(tgt, 26);
      target += prevT === null ? `M${x(t)},${y(v)}` : `H${x(t)}V${y(v)}`;
      prevT = tgt;
    }
    if (samples.length && prevT !== null) target += `H${x(Date.now() / 1000)}`;
    const bands = samples
      .filter((s) => s[3])
      .map((s) => svg`<rect class="heat" x=${x(s[0])} width=${Math.max(1, x(s[0] + step) - x(s[0]))} y=${PAD.top} height=${plotH} fill=${row.color}></rect>`);
    return svg`${bands}<path class="target" d=${target} stroke=${row.color}></path>`;
  }

  private onPointer(ev: PointerEvent, t0: number, t1: number, plotW: number, step: number): void {
    const svgEl = ev.currentTarget as SVGSVGElement;
    const rect = svgEl.getBoundingClientRect();
    const px = ev.clientX - rect.left;
    if (px < PAD.left || px > PAD.left + plotW) {
      this.hover = undefined;
      return;
    }
    const t = t0 + ((px - PAD.left) / plotW) * (t1 - t0);
    this.hover = Math.min(t1, Math.round(t / step) * step);
  }

  private onKey(ev: KeyboardEvent, t0: number, t1: number, step: number): void {
    if (ev.key === "Escape") {
      this.hover = undefined;
      return;
    }
    const delta = ev.key === "ArrowLeft" ? -step : ev.key === "ArrowRight" ? step : 0;
    if (!delta) return;
    ev.preventDefault();
    const start = this.hover ?? Math.floor(t1 / step) * step;
    this.hover = Math.max(Math.ceil(t0 / step) * step, Math.min(t1, start + (this.hover === undefined ? 0 : delta)));
  }

  /** One chip per zone: the line's colour, name and current temperature. */
  private renderLegend(row: Row) {
    const { zone } = row;
    const focused = this.focused === zone.zoneId;
    return html`<button
      type="button"
      role="listitem"
      class="chip ${focused ? "focused" : ""} ${this.focused && !focused ? "muted" : ""}"
      style=${`--c: ${row.color}`}
      aria-pressed=${focused ? "true" : "false"}
      @click=${() => (this.focused = focused ? undefined : zone.zoneId)}
    >
      <span class="dot"></span>
      <span class="cname">${zone.name}</span>
      <span class="ctemp">${zone.current !== undefined ? formatTemp(zone.current, this.hass) : "–"}</span>
      ${zone.heating ? html`<ha-icon class="cflame" icon="mdi:fire"></ha-icon>` : nothing}
    </button>`;
  }

  private renderRow(row: Row) {
    const hass = this.hass!;
    const { zone } = row;
    const focused = this.focused === zone.zoneId;
    const avg = row.history?.heating.average;
    const today = row.history?.heating.today;
    const target = zone.value === "off" ? this.L("off") : formatTemp(zone.value, hass);
    const sourceIcon =
      zone.source === "boost" ? "mdi:fire" : zone.source === "away" ? "mdi:home-export-outline" : zone.source === "manual" ? "mdi:hand-back-right-outline" : undefined;

    return html`
      <div
        class="zone ${focused ? "focused" : ""} ${this.focused && !focused ? "muted" : ""}"
        role="listitem"
        style=${`--c: ${row.color}`}
      >
        <button
          type="button"
          class="zhead"
          aria-pressed=${focused ? "true" : "false"}
          @click=${() => (this.focused = focused ? undefined : zone.zoneId)}
        >
          <svg class="key" viewBox="0 0 18 6" aria-hidden="true">
            <line x1="2" y1="3" x2="16" y2="3" stroke=${row.color} stroke-width="3" stroke-linecap="round"></line>
          </svg>
          <span class="zname">${zone.name}</span>
          ${zone.heating
            ? html`<span class="heating" title=${this.L("heating")}><ha-icon icon="mdi:fire"></ha-icon>${this.L("heating")}</span>`
            : nothing}
        </button>
        <button type="button" class="details" aria-label=${`${zone.name}: ${this.L("details")}`} @click=${() => openZoneDialog(zone.entityId, "overview", hass)}>
          <ha-icon icon="mdi:chevron-right"></ha-icon>
        </button>

        <div class="stats">
          <div class="stat">
            <span class="value">${zone.current !== undefined ? formatTemp(zone.current, hass) : "–"}</span>
            <span class="label">${this.L("current")}</span>
          </div>
          <div class="stat">
            <span class="value">${sourceIcon ? html`<ha-icon .icon=${sourceIcon}></ha-icon>` : nothing}${target}</span>
            <span class="label">${this.L("target")}</span>
          </div>
          ${zone.humidity !== undefined
            ? html`<div class="stat">
                <span class="value">${formatHumidity(zone.humidity, hass)}</span>
                <span class="label">${this.L("humidity")}</span>
              </div>`
            : nothing}
          <div class="stat" title=${today !== undefined ? this.L("today_hours", { h: fmtHours(today, hass) }) : ""}>
            <span class="value">${avg !== null && avg !== undefined ? `${fmtHours(avg, hass)} h` : today !== undefined ? `${fmtHours(today, hass)} h` : "–"}</span>
            <span class="label">${avg !== null && avg !== undefined ? this.L("heating_avg") : this.L("heating_today_short")}</span>
          </div>
        </div>

        <div class="strip">
          ${renderScheduleStrip({
            hass,
            schedule: this.schedules[zone.zoneId],
            source: zone.source,
            onOpen: () => openZoneDialog(zone.entityId, "schedule", hass),
            onResume: () => void hass.callService("luna_climate", "resume_schedule", { entity_id: zone.entityId }),
          })}
        </div>
      </div>
    `;
  }

  static styles = [
    scheduleStripStyles,
    css`
      :host {
        display: block;
        --luna-soft: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
        --hairline: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
      }
      ha-card {
        container-type: inline-size;
        padding: 16px 16px 14px;
        overflow: hidden;
      }
      button {
        font: inherit;
        color: inherit;
        -webkit-tap-highlight-color: transparent;
      }
      button:focus-visible,
      svg.plot:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
        border-radius: 6px;
      }

      /* legend (show_zones: false) */
      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 10px;
      }
      .chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 30px;
        padding: 0 11px 0 9px;
        border: none;
        border-radius: 15px;
        cursor: pointer;
        background: var(--luna-soft);
        font-size: 13px;
        transition: opacity 0.15s, background 0.15s;
      }
      .chip.focused {
        background: color-mix(in srgb, var(--c) 22%, transparent);
      }
      .chip.muted {
        opacity: 0.5;
      }
      .chip .dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: var(--c);
      }
      .chip .cname {
        font-weight: 600;
        color: var(--primary-text-color);
      }
      .chip .ctemp {
        color: var(--secondary-text-color);
        font-variant-numeric: tabular-nums;
      }
      .chip .cflame {
        --mdc-icon-size: 14px;
        color: ${unsafeCSS(LUNA.heat)};
      }

      /* header */
      .head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
        margin-bottom: 8px;
      }
      h2 {
        margin: 0;
        font-size: 18px;
        line-height: 24px;
        font-weight: 600;
        color: var(--primary-text-color);
      }
      .summary {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        font-size: 13px;
        color: var(--secondary-text-color);
      }
      .summary .flame {
        --mdc-icon-size: 15px;
        color: ${unsafeCSS(LUNA.heat)};
      }
      .range {
        display: inline-flex;
        padding: 3px;
        border-radius: 10px;
        background: var(--luna-soft);
      }
      .range button {
        all: unset;
        padding: 5px 11px;
        border-radius: 7px;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--secondary-text-color);
        cursor: pointer;
      }
      .range button.active {
        background: var(--ha-card-background, var(--card-background-color, #fff));
        color: var(--primary-text-color);
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);
      }
      .range button:focus-visible {
        outline: 2px solid var(--primary-color);
      }

      /* chart */
      .chart {
        position: relative;
        margin: 0 -4px;
      }
      svg.plot {
        display: block;
        width: 100%;
        height: auto;
        touch-action: pan-y;
        overflow: visible;
      }
      .grid {
        stroke: var(--hairline);
        stroke-width: 1;
      }
      .midnight {
        stroke: color-mix(in srgb, var(--primary-text-color) 18%, transparent);
        stroke-width: 1;
        stroke-dasharray: 2 3;
      }
      .ylabel,
      .xlabel {
        font-size: 11px;
        fill: var(--secondary-text-color);
        font-variant-numeric: tabular-nums;
      }
      .ylabel {
        text-anchor: end;
      }
      .xlabel {
        text-anchor: middle;
      }
      .xlabel.day {
        font-weight: 600;
        fill: var(--primary-text-color);
      }
      .line {
        fill: none;
        stroke-width: 2;
        stroke-linejoin: round;
        stroke-linecap: round;
        transition: opacity 150ms ease;
      }
      .line.dim {
        opacity: 0.18;
      }
      .line.focus {
        stroke-width: 2.5;
      }
      .target {
        fill: none;
        stroke-width: 1.5;
        stroke-dasharray: 5 4;
        opacity: 0.8;
      }
      .heat {
        opacity: 0.1;
      }
      .end,
      .dot {
        stroke: var(--ha-card-background, var(--card-background-color, #fff));
        stroke-width: 2;
      }
      .crosshair {
        stroke: var(--secondary-text-color);
        stroke-width: 1;
        opacity: 0.6;
      }
      .empty {
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        color: var(--secondary-text-color);
      }
      .tooltip {
        position: absolute;
        top: 6px;
        transform: translateX(12px);
        min-width: 140px;
        padding: 8px 10px;
        border-radius: 10px;
        background: var(--ha-card-background, var(--card-background-color, #fff));
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.18), 0 0 0 1px var(--hairline);
        pointer-events: none;
        font-size: 12.5px;
        color: var(--primary-text-color);
        z-index: 1;
      }
      .tooltip.left {
        transform: translateX(calc(-100% - 12px));
      }
      .tt-time {
        margin-bottom: 4px;
        font-size: 11.5px;
        font-weight: 600;
        color: var(--secondary-text-color);
      }
      .tt-row {
        display: flex;
        align-items: center;
        gap: 6px;
        line-height: 20px;
        white-space: nowrap;
      }
      .tt-row strong {
        min-width: 40px;
        font-variant-numeric: tabular-nums;
      }
      .tt-row span {
        color: var(--secondary-text-color);
      }
      .tt-key {
        width: 14px;
        height: 4px;
        flex: none;
      }

      /* zones */
      .zones {
        margin-top: 8px;
      }
      .zone {
        display: grid;
        grid-template-columns: 1fr auto;
        grid-template-areas:
          "head details"
          "stats stats"
          "strip strip";
        column-gap: 12px;
        padding: 12px 0;
        border-top: 1px solid var(--hairline);
        transition: opacity 150ms ease;
      }
      .zone.muted {
        opacity: 0.55;
      }
      @container (min-width: 720px) {
        .zone {
          grid-template-columns: minmax(260px, 5fr) 6fr auto;
          grid-template-areas:
            "head strip details"
            "stats strip details";
          align-items: center;
          row-gap: 6px;
        }
      }
      .zhead {
        all: unset;
        grid-area: head;
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        cursor: pointer;
        border-radius: 6px;
      }
      .zhead:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }
      .key {
        width: 18px;
        height: 6px;
        flex: none;
      }
      .zone.focused .key line {
        stroke-width: 4;
      }
      .zname {
        min-width: 0;
        font-size: 15px;
        font-weight: 600;
        color: var(--primary-text-color);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .heating {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        height: 22px;
        padding: 0 8px 0 5px;
        border-radius: 11px;
        font-size: 11.5px;
        font-weight: 600;
        color: ${unsafeCSS(LUNA.heat)};
        background: color-mix(in srgb, ${unsafeCSS(LUNA.heat)} 14%, transparent);
        --mdc-icon-size: 14px;
      }
      .heating ha-icon {
        animation: flicker 2.4s ease-in-out infinite;
      }
      @keyframes flicker {
        0%,
        100% {
          opacity: 1;
          transform: scale(1);
        }
        50% {
          opacity: 0.65;
          transform: scale(0.9);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .heating ha-icon {
          animation: none;
        }
      }
      .details {
        all: unset;
        grid-area: details;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        align-self: start;
        color: var(--secondary-text-color);
        cursor: pointer;
        --mdc-icon-size: 20px;
      }
      @container (min-width: 720px) {
        .details {
          align-self: center;
        }
      }
      .details:hover {
        background: var(--luna-soft);
      }
      .details:focus-visible {
        outline: 2px solid var(--primary-color);
      }
      .stats {
        grid-area: stats;
        display: flex;
        gap: 18px;
        flex-wrap: wrap;
        padding: 6px 0 0 26px;
      }
      .stat {
        display: flex;
        flex-direction: column;
        min-width: 44px;
      }
      .stat .value {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        font-size: 16px;
        font-weight: 600;
        color: var(--primary-text-color);
        font-variant-numeric: tabular-nums;
        --mdc-icon-size: 15px;
      }
      .stat .value ha-icon {
        color: var(--secondary-text-color);
      }
      .stat .label {
        font-size: 11.5px;
        color: var(--secondary-text-color);
      }
      .strip {
        grid-area: strip;
        min-width: 0;
        padding-top: 10px;
        --zone-color: var(--c);
      }
      @container (min-width: 720px) {
        .strip {
          padding-top: 0;
        }
      }
    `,
  ];
}

/** Value in force at ``t``: the sample in that bucket, or none in a gap. */
function valueAt(points: Array<[number, number | null]>, t: number, step: number): number | null {
  let best: number | null = null;
  let bestDist = Infinity;
  for (const [pt, v] of points) {
    const dist = Math.abs(pt - t);
    if (dist < bestDist && dist <= step) {
      best = v;
      bestDist = dist;
    }
  }
  return best;
}

function fmtHours(hours: number, hass: HomeAssistant): string {
  const lang = hass.locale?.language ?? "en";
  return hours.toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

