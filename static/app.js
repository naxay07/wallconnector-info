"use strict";
/* WC Info frontend: plain JS, no build step, no dependencies. */

// ------------------------------------------------------------------ i18n ---
const I18N = {
  tr: {
    tab_overview: "Genel Bakış", tab_history: "Geçmiş", tab_sessions: "Oturumlar", tab_device: "Cihaz",
    sec_status: "Durum", sec_live: "Anlık", sec_graphs: "Grafikler", sec_energy: "Enerji",
    st_charging: "Şarj ediliyor", st_connected: "Araç bağlı", st_idle: "Araç bağlı değil",
    st_offline: "Şarj ünitesi kapalı", st_connecting: "Bağlanıyor…", st_loading: "Yükleniyor…",
    off_banner: "Şarj ünitesi kapalı veya ulaşılamıyor · kayıt duraklatıldı", off_hint: "açıldığında otomatik olarak bağlanır",
    offline_short: "Kapalı", last_data: "Son veri", ago: "{d} önce", never_seen: "Henüz veri alınamadı",
    log_paused: "Duraklatıldı (şarj ünitesi kapalı)", reason_off: "şarj ünitesi kapatıldı",
    power: "Güç", session_energy: "Oturum enerjisi", vehicle_current: "Araç akımı",
    session_time: "Oturum süresi", charge_time: "Şarj süresi", grid_voltage: "Şebeke gerilimi",
    grid_freq: "Şebeke frekansı", handle_temp: "Tabanca sıcaklığı", pcb_temp: "Kart (PCB) sıcaklığı",
    mcu_temp: "İşlemci (MCU) sıcaklığı", phases: "Fazlar", phase: "Faz", voltage: "Gerilim",
    current: "Akım", neutral: "Nötr", today: "Bugün", this_month: "Bu ay",
    lifetime_energy: "Toplam enerji", last_session: "Son oturum", current_session: "Mevcut oturum",
    vehicle: "Araç", contactor: "Kontaktör", closed: "Kapalı", open: "Açık", yes: "Evet", no: "Hayır",
    connected: "Bağlı", disconnected: "Bağlı değil", wifi: "Wi-Fi", internet: "İnternet",
    temps: "Sıcaklıklar", currents: "Akımlar", voltages: "Gerilimler", frequency: "Frekans",
    wifi_signal: "Wi-Fi sinyali", daily_energy: "Günlük enerji", state_timeline: "Durum",
    r_1h: "1 sa", r_6h: "6 sa", r_24h: "24 sa", r_3d: "3 g", r_7d: "7 g", r_30d: "30 g",
    sessions_count: "Oturum sayısı", total_energy: "Toplam enerji", avg_energy: "Ortalama enerji",
    total_charge_time: "Toplam şarj süresi",
    start: "Başlangıç", end: "Bitiş", duration: "Süre", energy: "Enerji", peak_power: "Tepe güç",
    max_handle: "Maks. tabanca", avg_voltage: "Ort. gerilim", in_progress: "Devam ediyor",
    no_sessions: "Henüz kayıtlı oturum yok", no_data: "Henüz veri yok", export_csv: "CSV indir",
    device_info: "Cihaz bilgisi", firmware: "Yazılım sürümü", part_number: "Parça numarası",
    serial: "Seri numarası", web_service: "Bulut sunucusu", host: "Adres", git_branch: "Dal",
    ssid: "Ağ (SSID)", rssi: "Sinyal (RSSI)", snr: "Sinyal/gürültü (SNR)", signal_strength: "Sinyal gücü",
    ip: "IP adresi", mac: "MAC adresi", lifetime: "Ömür boyu sayaçlar", charge_starts: "Şarj başlatma",
    connector_cycles: "Takma / çıkarma", contactor_cycles: "Kontaktör çevrimi",
    contactor_cycles_loaded: "Yük altında kontaktör", charging_time_total: "Toplam şarj süresi",
    thermal_foldbacks: "Termal güç düşürme", alert_count: "Uyarı sayacı", uptime: "Çalışma süresi",
    avg_startup_temp: "Ort. başlangıç sıcaklığı", diagnostics: "Tanılama", evse_state: "EVSE durumu",
    config_status: "Yapılandırma durumu", not_ready: "Hazır değil kodları", alerts: "Aktif uyarılar",
    pilot_high: "Pilot (yüksek)", pilot_low: "Pilot (düşük)", prox: "Proximity gerilimi",
    relay: "Röle gerilimi", thermopile: "Termopil", session_s: "Oturum süresi (cihaz)",
    app: "Uygulama", logging: "Kayıt", log_on: "Açık · her {n} dk'da bir toplu yazma",
    log_off: "Kapalı (yalnızca RAM)", db_size: "Veritabanı boyutu", last_flush: "Son diske yazma",
    retention: "Saklama süresi", pending: "Yazılmayı bekleyen", poll: "Sorgu aralığı",
    app_uptime: "Uygulama çalışma süresi", app_version: "Uygulama sürümü",
    events: "Kayıt defteri", raw: "Ham veri (JSON)", none: "Yok",
    unreachable: "Şarj ünitesine ulaşılamıyor", server_down: "Sunucuya ulaşılamıyor",
    demo: "Demo modu: veriler simüle ediliyor", alert_active: "Aktif uyarı",
    unknown_alert: "Tanımlanmamış uyarı kodu", updated: "Güncellendi", live: "Canlı",
    theme_auto: "Tema: otomatik", theme_light: "Tema: açık", theme_dark: "Tema: koyu",
    lang_title: "Dil / Language", days: "gün", never: "Henüz yok", per_day: "Günlük ortalama",
    total: "Toplam", peak: "tepe", sessions_short: "oturum", phases_n: "{n} faz",
    ev_app_start: "Uygulama başlatıldı", ev_session_start: "Araç bağlandı", ev_session_end: "Araç ayrıldı",
    ev_charging_start: "Şarj başladı", ev_charging_stop: "Şarj durdu", ev_state: "EVSE durumu değişti",
    ev_reboot: "Şarj ünitesi yeniden başladı", ev_unreachable: "Şarj ünitesi kapandı / ulaşılamıyor",
    ev_recovered: "Şarj ünitesi açıldı", ev_alert_on: "Uyarı başladı", ev_alert_off: "Uyarı bitti",
    ev_wifi_down: "Wi-Fi bağlantısı koptu", ev_wifi_up: "Wi-Fi bağlandı",
    ev_internet_down: "İnternet bağlantısı koptu", ev_internet_up: "İnternet bağlandı",
    u_h: "sa", u_m: "dk", u_s: "sn", u_d: "g",
  },
  en: {
    tab_overview: "Overview", tab_history: "History", tab_sessions: "Sessions", tab_device: "Device",
    sec_status: "Status", sec_live: "Live", sec_graphs: "Graphs", sec_energy: "Energy",
    st_charging: "Charging", st_connected: "Vehicle connected", st_idle: "Not connected",
    st_offline: "Charger off", st_connecting: "Connecting…", st_loading: "Loading…",
    off_banner: "Wall Connector is off or unreachable · logging paused", off_hint: "reconnects automatically when it is switched on",
    offline_short: "Off", last_data: "Last data", ago: "{d} ago", never_seen: "No data received yet",
    log_paused: "Paused (charger is off)", reason_off: "charger switched off",
    power: "Power", session_energy: "Session energy", vehicle_current: "Vehicle current",
    session_time: "Session duration", charge_time: "Charging time", grid_voltage: "Grid voltage",
    grid_freq: "Grid frequency", handle_temp: "Handle temperature", pcb_temp: "PCB temperature",
    mcu_temp: "MCU temperature", phases: "Phases", phase: "Phase", voltage: "Voltage",
    current: "Current", neutral: "Neutral", today: "Today", this_month: "This month",
    lifetime_energy: "Lifetime energy", last_session: "Last session", current_session: "Current session",
    vehicle: "Vehicle", contactor: "Contactor", closed: "Closed", open: "Open", yes: "Yes", no: "No",
    connected: "Connected", disconnected: "Disconnected", wifi: "Wi-Fi", internet: "Internet",
    temps: "Temperatures", currents: "Currents", voltages: "Voltages", frequency: "Frequency",
    wifi_signal: "Wi-Fi signal", daily_energy: "Daily energy", state_timeline: "State",
    r_1h: "1 h", r_6h: "6 h", r_24h: "24 h", r_3d: "3 d", r_7d: "7 d", r_30d: "30 d",
    sessions_count: "Sessions", total_energy: "Total energy", avg_energy: "Average energy",
    total_charge_time: "Total charging time",
    start: "Start", end: "End", duration: "Duration", energy: "Energy", peak_power: "Peak power",
    max_handle: "Max handle", avg_voltage: "Avg voltage", in_progress: "In progress",
    no_sessions: "No sessions recorded yet", no_data: "No data yet", export_csv: "Download CSV",
    device_info: "Device info", firmware: "Firmware", part_number: "Part number",
    serial: "Serial number", web_service: "Cloud service", host: "Address", git_branch: "Branch",
    ssid: "Network (SSID)", rssi: "Signal (RSSI)", snr: "Signal/noise (SNR)", signal_strength: "Signal strength",
    ip: "IP address", mac: "MAC address", lifetime: "Lifetime counters", charge_starts: "Charge starts",
    connector_cycles: "Connector cycles", contactor_cycles: "Contactor cycles",
    contactor_cycles_loaded: "Contactor cycles under load", charging_time_total: "Total charging time",
    thermal_foldbacks: "Thermal foldbacks", alert_count: "Alert counter", uptime: "Uptime",
    avg_startup_temp: "Avg startup temperature", diagnostics: "Diagnostics", evse_state: "EVSE state",
    config_status: "Config status", not_ready: "Not-ready codes", alerts: "Active alerts",
    pilot_high: "Pilot high", pilot_low: "Pilot low", prox: "Proximity voltage",
    relay: "Relay voltage", thermopile: "Thermopile", session_s: "Session time (device)",
    app: "Application", logging: "Logging", log_on: "On · batched write every {n} min",
    log_off: "Off (RAM only)", db_size: "Database size", last_flush: "Last disk write",
    retention: "Retention", pending: "Waiting to be written", poll: "Poll interval",
    app_uptime: "App uptime", app_version: "App version",
    events: "Logbook", raw: "Raw data (JSON)", none: "None",
    unreachable: "Cannot reach the Wall Connector", server_down: "Cannot reach the server",
    demo: "Demo mode: simulated data", alert_active: "Active alert",
    unknown_alert: "Undocumented alert code", updated: "Updated", live: "Live",
    theme_auto: "Theme: auto", theme_light: "Theme: light", theme_dark: "Theme: dark",
    lang_title: "Dil / Language", days: "days", never: "Not yet", per_day: "Daily average",
    total: "Total", peak: "peak", sessions_short: "sessions", phases_n: "{n} phase",
    ev_app_start: "App started", ev_session_start: "Vehicle plugged in", ev_session_end: "Vehicle unplugged",
    ev_charging_start: "Charging started", ev_charging_stop: "Charging stopped", ev_state: "EVSE state changed",
    ev_reboot: "Wall Connector rebooted", ev_unreachable: "Wall Connector off / unreachable",
    ev_recovered: "Wall Connector back online", ev_alert_on: "Alert raised", ev_alert_off: "Alert cleared",
    ev_wifi_down: "Wi-Fi disconnected", ev_wifi_up: "Wi-Fi connected",
    ev_internet_down: "Internet lost", ev_internet_up: "Internet restored",
    u_h: "h", u_m: "min", u_s: "s", u_d: "d",
  },
};
// EVSE states are undocumented; names merged from HA, wallmonitor and wallconnectorlog findings.
const EVSE = {
  tr: { 0: "Başlatılıyor", 1: "Araç yok", 2: "Araç algılandı", 3: "Hazır", 4: "Bağlı, beklemede",
        5: "Zamanlanmış şarj", 6: "Bağlantı kuruluyor", 7: "El sıkışma", 8: "Şarj tamamlandı",
        9: "Bağlı, şarj etmiyor", 10: "Şarj (düşük güç)", 11: "Şarj ediliyor" },
  en: { 0: "Booting", 1: "No vehicle", 2: "Vehicle detected", 3: "Ready", 4: "Connected, idle",
        5: "Scheduled charging", 6: "Negotiating", 7: "Handshake", 8: "Charging finished",
        9: "Connected, not charging", 10: "Charging (reduced)", 11: "Charging" },
};
const ALERTS = {
  40: { tr: "Yüksek sıcaklık algılandı, şarj akımı sınırlandı", en: "High temperature detected, charging limited" },
};

let LANG = localStorage.getItem("wc-lang") || "tr";
const t = (k, vars) => {
  let s = (I18N[LANG] && I18N[LANG][k]) || I18N.en[k] || k;
  if (vars) for (const [a, b] of Object.entries(vars)) s = s.replace("{" + a + "}", b);
  return s;
};
const locale = () => (LANG === "tr" ? "tr-TR" : "en-GB");

// ---------------------------------------------------------- formatting ---
const _nf = {};
function nf(v, d = 1) {
  if (v == null || !isFinite(v)) return "—";
  const key = LANG + d;
  if (!_nf[key]) _nf[key] = new Intl.NumberFormat(locale(), { minimumFractionDigits: d, maximumFractionDigits: d });
  return _nf[key].format(v);
}
const unit = (v, u, d = 1) => (v == null || !isFinite(v) ? "—" : nf(v, d) + " " + u);
const kw = (w, d = 2) => (w == null ? "—" : unit(w / 1000, "kW", d));
const kwh = (wh, d = 2) => (wh == null ? "—" : unit(wh / 1000, "kWh", d));
function dur(s, withSec = false) {
  if (s == null || !isFinite(s)) return "—";
  s = Math.max(0, Math.round(s));
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  const p = [];
  if (d) p.push(d + " " + t("u_d"));
  if (h || d) p.push(h + " " + t("u_h"));
  if (!d) p.push(m + " " + t("u_m"));
  if (withSec && !d && !h) p.push(sec + " " + t("u_s"));
  return p.join(" ");
}
const dt = (ts, opt) => (ts ? new Date(ts * 1000).toLocaleString(locale(), opt || { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) : "—");
const tm = (ts) => (ts ? new Date(ts * 1000).toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "—");
function bytes(n) {
  if (n == null) return "—";
  if (n < 1024) return n + " B";
  if (n < 1048576) return nf(n / 1024, 1) + " KB";
  return nf(n / 1048576, 1) + " MB";
}
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const cssVar = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// ---------------------------------------------------------------- theme ---
let THEME = localStorage.getItem("wc-theme") || "auto";
const mq = matchMedia("(prefers-color-scheme: dark)");
function applyTheme() {
  const dark = THEME === "dark" || (THEME === "auto" && mq.matches);
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  $('meta[name="theme-color"]').setAttribute("content", dark ? "#111111" : "#fafafa");
  const icon = { auto: "mdi-theme-light-dark", light: "mdi-white-balance-sunny", dark: "mdi-weather-night" }[THEME];
  $("#btn-theme .mdi").className = "mdi " + icon;
  $("#btn-theme").title = t("theme_" + THEME);
  CHARTS.forEach((c) => c.draw());
}
mq.addEventListener("change", applyTheme);
$("#btn-theme").onclick = () => {
  THEME = { auto: "light", light: "dark", dark: "auto" }[THEME];
  localStorage.setItem("wc-theme", THEME);
  applyTheme();
};
$("#btn-lang").onclick = () => {
  LANG = LANG === "tr" ? "en" : "tr";
  localStorage.setItem("wc-lang", LANG);
  renderAll();
};

// --------------------------------------------------------------- charts ---
const CHARTS = new Set();
const COLORS = {
  p: "--amber", iv: "--primary", ia: "#e53935", ib: "#8e24aa", ic: "#1e88e5", ineu: "--grey",
  va: "#e53935", vb: "#8e24aa", vc: "#1e88e5", gv: "--teal", hz: "--purple",
  th: "#ff7043", tp: "#ab47bc", tm: "#26a69a", rssi: "--blue",
};
const colorOf = (k) => { const c = COLORS[k] || "--primary"; return c.startsWith("--") ? cssVar(c) : c; };
const tip = $("#tooltip");

function niceStep(range, n) {
  const raw = range / n, mag = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / mag;
  return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * mag;
}
const TSTEPS = [60, 300, 600, 900, 1800, 3600, 7200, 10800, 21600, 43200, 86400, 172800, 604800];

class LineChart {
  /* opts: {series:[{k,label,unit,d,fill}], timeline, yMin, yMax} */
  constructor(el, opts) {
    this.el = el; this.opts = opts; this.hidden = new Set(); this.data = null; this.hover = null;
    el.innerHTML = "";
    this.canvas = document.createElement("canvas");
    el.appendChild(this.canvas);
    this.ro = new ResizeObserver(() => this.draw());
    this.ro.observe(el);
    const move = (e) => {
      const r = this.canvas.getBoundingClientRect();
      const p = e.touches ? e.touches[0] : e;
      this.hover = { x: p.clientX - r.left, cx: p.clientX, cy: p.clientY };
      this.draw();
    };
    const leave = () => { this.hover = null; tip.hidden = true; this.draw(); };
    el.addEventListener("mousemove", move);
    el.addEventListener("touchstart", move, { passive: true });
    el.addEventListener("touchmove", move, { passive: true });
    el.addEventListener("mouseleave", leave);
    el.addEventListener("touchend", () => setTimeout(leave, 1500));
    CHARTS.add(this);
  }
  destroy() { this.ro.disconnect(); CHARTS.delete(this); }
  set(data, from, to) {
    this.data = data; this.from = from; this.to = to;
    if (data) {
      this.idx = {}; data.cols.forEach((c, i) => (this.idx[c] = i));
    }
    this.draw();
  }
  toggle(k) { this.hidden.has(k) ? this.hidden.delete(k) : this.hidden.add(k); this.draw(); }
  draw() {
    const el = this.el, cv = this.canvas, W = el.clientWidth, H = el.clientHeight;
    if (!W || !H) return;
    const dpr = window.devicePixelRatio || 1;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    }
    const g = cv.getContext("2d");
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    const text2 = cssVar("--text2"), div = cssVar("--divider");
    g.font = "11px " + getComputedStyle(document.body).fontFamily;
    const rows = this.data ? this.data.rows : [];
    const series = this.opts.series.filter((s) => !this.hidden.has(s.k) && this.idx && this.idx[s.k] != null);
    const tl = this.opts.timeline ? 10 : 0;
    const L = 44, R = 10, T = 8 + (tl ? tl + 6 : 0), B = 22;
    const x0 = this.from ?? (rows[0] ? rows[0][0] : 0), x1 = this.to ?? (rows.length ? rows[rows.length - 1][0] : 1);
    let lo = Infinity, hi = -Infinity;
    for (const r of rows) for (const s of series) {
      const v = r[this.idx[s.k]];
      if (v != null) { if (v < lo) lo = v; if (v > hi) hi = v; }
    }
    if (!isFinite(lo)) {
      g.fillStyle = text2; g.textAlign = "center";
      g.fillText(t("no_data"), W / 2, H / 2);
      return;
    }
    const sc = this.opts.scale || 1;
    lo /= sc; hi /= sc;
    if (this.opts.yMin != null) lo = Math.min(lo, this.opts.yMin);
    if (this.opts.yMax != null) hi = Math.max(hi, this.opts.yMax);
    if (hi - lo < (this.opts.minRange || 1e-6)) { const m = (hi + lo) / 2, h = (this.opts.minRange || 1) / 2; lo = m - h; hi = m + h; }
    const step = niceStep(hi - lo, Math.max(2, Math.floor((H - T - B) / 40)));
    lo = Math.floor(lo / step) * step; hi = Math.ceil(hi / step) * step;
    const X = (ts) => L + ((ts - x0) / (x1 - x0 || 1)) * (W - L - R);
    const Y = (v) => T + (1 - (v / sc - lo) / (hi - lo || 1)) * (H - T - B);
    // grid + y labels
    g.strokeStyle = div; g.lineWidth = 1; g.fillStyle = text2; g.textAlign = "right"; g.textBaseline = "middle";
    const dec = step < 1 ? Math.min(3, Math.ceil(-Math.log10(step))) : 0;
    for (let v = lo; v <= hi + step / 2; v += step) {
      const y = Math.round(T + (1 - (v - lo) / (hi - lo)) * (H - T - B)) + 0.5;
      g.beginPath(); g.moveTo(L, y); g.lineTo(W - R, y); g.stroke();
      g.fillText(nf(v, dec), L - 6, y);
    }
    // x labels
    const span = x1 - x0, tstep = TSTEPS.find((s) => (span / s) <= Math.max(2, Math.floor((W - L - R) / 70))) || 604800;
    const tz = new Date().getTimezoneOffset() * 60;
    g.textAlign = "center"; g.textBaseline = "top";
    const long = span > 2 * 86400;
    for (let ts = Math.ceil((x0 - tz) / tstep) * tstep + tz; ts <= x1; ts += tstep) {
      const x = X(ts);
      if (x < L + 12 || x > W - R - 12) continue;
      const d = new Date(ts * 1000);
      const lab = long || tstep >= 86400 ? d.toLocaleDateString(locale(), { day: "2-digit", month: "short" })
        : d.toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" });
      g.fillText(lab, x, H - B + 6);
    }
    // gap threshold
    const gap = Math.max(400, span / 120);
    // state timeline (HA history-graph style band)
    if (tl) {
      const st = this.idx.st, cols = [cssVar("--chip"), cssVar("--blue"), cssVar("--green")];
      g.fillStyle = cols[0]; g.fillRect(L, 6, W - L - R, tl);
      for (let i = 0; i < rows.length; i++) {
        const s = rows[i][st]; if (!s) continue;
        const nx = i + 1 < rows.length && rows[i + 1][0] - rows[i][0] < gap ? rows[i + 1][0] : rows[i][0] + Math.min(gap, 60);
        g.fillStyle = cols[s]; g.fillRect(X(rows[i][0]), 6, Math.max(1, X(nx) - X(rows[i][0])), tl);
      }
    }
    // series
    g.save(); g.beginPath(); g.rect(L, T - 2, W - L - R, H - T - B + 4); g.clip();
    for (const s of series) {
      const i = this.idx[s.k], col = colorOf(s.k);
      const segs = []; let cur = [];
      for (let j = 0; j < rows.length; j++) {
        const v = rows[j][i];
        if (v == null || (cur.length && rows[j][0] - cur[cur.length - 1][0] > gap)) { if (cur.length) segs.push(cur); cur = []; }
        if (v != null) cur.push([rows[j][0], v]);
      }
      if (cur.length) segs.push(cur);
      for (const seg of segs) {
        g.beginPath();
        seg.forEach(([ts, v], k) => (k ? g.lineTo(X(ts), Y(v)) : g.moveTo(X(ts), Y(v))));
        g.strokeStyle = col; g.lineWidth = 1.6; g.lineJoin = "round"; g.stroke();
        if (s.fill) {
          g.lineTo(X(seg[seg.length - 1][0]), Y(Math.max(lo, 0) * sc)); g.lineTo(X(seg[0][0]), Y(Math.max(lo, 0) * sc)); g.closePath();
          const grd = g.createLinearGradient(0, T, 0, H - B);
          grd.addColorStop(0, col + "55"); grd.addColorStop(1, col + "08");
          g.fillStyle = grd; g.fill();
        }
      }
    }
    g.restore();
    // hover
    if (this.hover && rows.length && this.hover.x >= L && this.hover.x <= W - R) {
      const ts = x0 + ((this.hover.x - L) / (W - L - R)) * (x1 - x0);
      let a = 0, b = rows.length - 1;
      while (b - a > 1) { const m = (a + b) >> 1; rows[m][0] < ts ? (a = m) : (b = m); }
      const j = Math.abs(rows[a][0] - ts) < Math.abs(rows[b][0] - ts) ? a : b, r = rows[j], x = X(r[0]);
      g.strokeStyle = text2; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(x + .5, T); g.lineTo(x + .5, H - B); g.stroke(); g.setLineDash([]);
      let html = `<b>${esc(dt(r[0], { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", second: span < 7200 ? "2-digit" : undefined }))}</b>`;
      for (const s of series) {
        const v = r[this.idx[s.k]];
        if (v == null) continue;
        g.fillStyle = colorOf(s.k); g.beginPath(); g.arc(x, Y(v), 3.5, 0, 7); g.fill();
        html += `<div class="row"><span><i style="background:${colorOf(s.k)}"></i>${esc(s.label())}</span><span>${unit(v / sc, s.unit, s.d ?? 1)}</span></div>`;
      }
      if (this.opts.timeline) html += `<div class="row"><span>${t("state_timeline")}</span><span>${t(["st_idle", "st_connected", "st_charging"][r[this.idx.st] || 0])}</span></div>`;
      tip.innerHTML = html; tip.hidden = false;
      const tw = tip.offsetWidth, th = tip.offsetHeight;
      let left = this.hover.cx + 14; if (left + tw > innerWidth - 8) left = this.hover.cx - tw - 14;
      tip.style.left = Math.max(8, left) + "px";
      tip.style.top = Math.max(8, Math.min(innerHeight - th - 8, this.hover.cy - th / 2)) + "px";
    }
  }
}

class BarChart {
  constructor(el, opts) {
    this.el = el; this.opts = opts || {}; this.items = []; this.hover = null;
    el.innerHTML = ""; this.canvas = document.createElement("canvas"); el.appendChild(this.canvas);
    this.ro = new ResizeObserver(() => this.draw()); this.ro.observe(el);
    const move = (e) => { const r = this.canvas.getBoundingClientRect(), p = e.touches ? e.touches[0] : e; this.hover = { x: p.clientX - r.left, cx: p.clientX, cy: p.clientY }; this.draw(); };
    el.addEventListener("mousemove", move); el.addEventListener("touchstart", move, { passive: true });
    el.addEventListener("mouseleave", () => { this.hover = null; tip.hidden = true; this.draw(); });
    CHARTS.add(this);
  }
  destroy() { this.ro.disconnect(); CHARTS.delete(this); }
  set(items) { this.items = items; this.draw(); }
  draw() {
    const el = this.el, cv = this.canvas, W = el.clientWidth, H = el.clientHeight;
    if (!W || !H) return;
    const dpr = window.devicePixelRatio || 1;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.font = "11px " + getComputedStyle(document.body).fontFamily;
    const L = 40, R = 8, T = 8, B = 22, items = this.items, n = items.length || 1;
    const max = Math.max(1, ...items.map((i) => i.v));
    const step = niceStep(max, 4), hi = Math.ceil(max / step) * step;
    g.strokeStyle = cssVar("--divider"); g.fillStyle = cssVar("--text2"); g.textAlign = "right"; g.textBaseline = "middle";
    for (let v = 0; v <= hi + step / 2; v += step) {
      const y = Math.round(T + (1 - v / hi) * (H - T - B)) + .5;
      g.beginPath(); g.moveTo(L, y); g.lineTo(W - R, y); g.stroke(); g.fillText(nf(v, step < 1 ? 1 : 0), L - 6, y);
    }
    const bw = (W - L - R) / n, col = cssVar("--primary");
    let hi_i = -1;
    if (this.hover) hi_i = Math.floor((this.hover.x - L) / bw);
    g.textAlign = "center"; g.textBaseline = "top";
    const every = Math.ceil(n / Math.max(1, Math.floor((W - L - R) / 44)));
    items.forEach((it, i) => {
      const h = (it.v / hi) * (H - T - B), x = L + i * bw + bw * 0.15, w = bw * 0.7;
      g.fillStyle = i === hi_i ? col : col + "b0";
      if (h > 0) { g.beginPath(); g.roundRect ? g.roundRect(x, H - B - h, w, h, [3, 3, 0, 0]) : g.rect(x, H - B - h, w, h); g.fill(); }
      if ((n - 1 - i) % every === 0) { g.fillStyle = cssVar("--text2"); g.fillText(it.label, L + i * bw + bw / 2, H - B + 6); }
    });
    if (hi_i >= 0 && hi_i < n) {
      const it = items[hi_i];
      tip.innerHTML = `<b>${esc(it.title)}</b><div class="row"><span>${t("energy")}</span><span>${unit(it.v, "kWh", 2)}</span></div>` +
        (it.sessions ? `<div class="row"><span>${t("sessions_count")}</span><span>${it.sessions}</span></div>` : "");
      tip.hidden = false;
      const tw = tip.offsetWidth; let left = this.hover.cx + 14; if (left + tw > innerWidth - 8) left = this.hover.cx - tw - 14;
      tip.style.left = left + "px"; tip.style.top = (this.hover.cy - 30) + "px";
    }
  }
}

function legendHTML(chartId, series) {
  return `<div class="legend" data-legend="${chartId}">` +
    series.map((s) => `<span data-k="${s.k}"><i style="background:${colorOf(s.k)}"></i>${esc(s.label())}</span>`).join("") + "</div>";
}
function bindLegend(root, chart) {
  const lg = $(`[data-legend="${chart.id}"]`, root);
  if (!lg) return;
  $$("span", lg).forEach((sp) => (sp.onclick = () => { chart.toggle(sp.dataset.k); sp.classList.toggle("off"); }));
}

// ------------------------------------------------------- series presets ---
const S = (k, label, u, d) => ({ k, label: () => t(label), unit: u, d });
const PRESETS = {
  power: { series: [{ ...S("p", "power", "kW", 2), fill: true }], scale: 1000, yMin: 0, timeline: true, minRange: 1 },
  temps: { series: [S("th", "handle_temp", "°C", 1), S("tp", "pcb_temp", "°C", 1), S("tm", "mcu_temp", "°C", 1)], minRange: 5 },
  currents: { series: [S("ia", "L1", "A", 1), S("ib", "L2", "A", 1), S("ic", "L3", "A", 1), S("iv", "vehicle_current", "A", 1), S("ineu", "neutral", "A", 1)], yMin: 0, minRange: 2 },
  voltages: { series: [S("va", "L1", "V", 1), S("vb", "L2", "V", 1), S("vc", "L3", "V", 1), S("gv", "grid_voltage", "V", 1)], minRange: 10 },
  freq: { series: [S("hz", "grid_freq", "Hz", 3)], minRange: 0.1 },
  rssi: { series: [S("rssi", "rssi", "dBm", 0)], minRange: 10 },
};

// ----------------------------------------------------------- data/state ---
let LIVE = null, SERVER_OK = true, VIEW = location.hash.slice(1) || "overview";
const RANGES = { "1h": 1, "6h": 6, "24h": 24, "3d": 72, "7d": 168, "30d": 720 };
let OV_RANGE = localStorage.getItem("wc-ovr") || "6h", HIST_RANGE = localStorage.getItem("wc-hr") || "24h";
const api = (p) => fetch(p, { cache: "no-store" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });

function stateOf(d) {
  if (!d) return { key: "st_loading", icon: "mdi-progress-clock", c: "--grey" };
  // Switched off is the normal resting state for this charger: grey, not red.
  if (!d.ok && !d.down_since) return { key: "st_connecting", icon: "mdi-lan-pending", c: "--grey" };
  if (!d.ok) return { key: "st_offline", icon: "mdi-power-standby", c: "--grey" };
  if (d.st === 2) return { key: "st_charging", icon: "mdi-battery-charging-high", c: "--green", pulse: true };
  if (d.st === 1) return { key: "st_connected", icon: "mdi-ev-plug-type2", c: "--blue" };
  return { key: "st_idle", icon: "mdi-power-plug-off-outline", c: "--grey" };
}
function wifiIcon(r) {
  if (r == null) return "mdi-wifi-off";
  return r > -55 ? "mdi-wifi-strength-4" : r > -65 ? "mdi-wifi-strength-3" : r > -75 ? "mdi-wifi-strength-2" : "mdi-wifi-strength-1";
}

// Every value on the page, by key. Elements opt in with data-v="key".
function values(d) {
  // While the charger is off, live readings are blanked instead of showing stale numbers;
  // identity (version) and lifetime counters stay as last known.
  const ok = !!(d && d.ok);
  const v = (ok && d.vitals) || {}, w = (ok && d.wifi) || {}, lt = (d && d.lifetime) || {}, ver = (d && d.version) || {}, app = (d && d.app) || {};
  const s = d && d.session;
  const st = stateOf(d);
  const now = Date.now() / 1000;
  const lastS = LAST_SESSION;
  const ph = (V, I) => (v.contactor_closed && V > 100 && I > 0.5 ? V * I : 0);
  return {
    state: t(st.key),
    state_sub: ok ? (v.evse_state != null ? `${(EVSE[LANG][v.evse_state] || "?")} · ${t("evse_state")} ${v.evse_state}` : "")
      : d && d.down_since ? lastSeen(d) : "",
    power: kw(ok ? d.power_w : null), session_energy: !ok ? "—" : v.vehicle_connected ? kwh(v.session_energy_wh) : kwh(0),
    vehicle_current: unit(v.vehicle_current_a, "A", 1), session_time: v.vehicle_connected ? dur(v.session_s) : "—",
    charge_time: s ? dur(s.charge_s) : "—",
    grid_voltage: unit(v.grid_v, "V", 1), grid_freq: unit(v.grid_hz, "Hz", 2), grid_freq3: unit(v.grid_hz, "Hz", 3),
    handle_temp: unit(v.handle_temp_c, "°C", 1), pcb_temp: unit(v.pcba_temp_c, "°C", 1), mcu_temp: unit(v.mcu_temp_c, "°C", 1),
    va: unit(v.voltageA_v, "V", 1), vb: unit(v.voltageB_v, "V", 1), vc: unit(v.voltageC_v, "V", 1),
    ia: unit(v.currentA_a, "A", 1), ib: unit(v.currentB_a, "A", 1), ic: unit(v.currentC_a, "A", 1), in: unit(v.currentN_a, "A", 1),
    pa: ok ? kw(ph(v.voltageA_v, v.currentA_a)) : "—", pb: ok ? kw(ph(v.voltageB_v, v.currentB_a)) : "—", pc: ok ? kw(ph(v.voltageC_v, v.currentC_a)) : "—",
    phases_n: d && d.phases ? t("phases_n", { n: d.phases }) : "",
    today: kwh(d && d.today_wh, 2), month: kwh(d && d.month_wh, 1), lifetime_energy: lt.energy_wh >= 1e6 ? unit(lt.energy_wh / 1e6, "MWh", 2) : kwh(lt.energy_wh, 0),
    vehicle: !ok ? "—" : v.vehicle_connected ? t("connected") : t("disconnected"),
    contactor: !ok ? "—" : v.contactor_closed ? t("closed") : t("open"),
    wifi: w.wifi_rssi != null ? unit(w.wifi_rssi, "dBm", 0) : "—",
    internet: w.internet == null ? "—" : w.internet ? t("connected") : t("disconnected"),
    firmware: ver.firmware_version || "—", part_number: ver.part_number || "—", serial: ver.serial_number || "—",
    web_service: ver.web_service || "—", git_branch: ver.git_branch || "—", host: d ? d.host : "—",
    ssid: w.wifi_ssid_text || "—", rssi: unit(w.wifi_rssi, "dBm", 0), snr: unit(w.wifi_snr, "dB", 0),
    signal_strength: w.wifi_signal_strength != null ? w.wifi_signal_strength + " %" : "—",
    ip: w.wifi_infra_ip || "—", mac: w.wifi_mac || "—",
    wifi_connected: w.wifi_connected == null ? "—" : w.wifi_connected ? t("connected") : t("disconnected"),
    charge_starts: lt.charge_starts != null ? nf(lt.charge_starts, 0) : "—",
    connector_cycles: lt.connector_cycles != null ? nf(lt.connector_cycles, 0) : "—",
    contactor_cycles: lt.contactor_cycles != null ? nf(lt.contactor_cycles, 0) : "—",
    contactor_cycles_loaded: lt.contactor_cycles_loaded != null ? nf(lt.contactor_cycles_loaded, 0) : "—",
    charging_time_total: dur(lt.charging_time_s), thermal_foldbacks: lt.thermal_foldbacks != null ? nf(lt.thermal_foldbacks, 0) : "—",
    alert_count: lt.alert_count != null ? nf(lt.alert_count, 0) : "—", uptime: dur(v.uptime_s ?? lt.uptime_s),
    avg_startup_temp: unit(lt.avg_startup_temp, "°C", 1),
    evse_state: v.evse_state != null ? `${v.evse_state} · ${EVSE[LANG][v.evse_state] || "?"}` : "—",
    config_status: v.config_status ?? "—",
    not_ready: v.evse_not_ready_reasons ? (v.evse_not_ready_reasons.length ? v.evse_not_ready_reasons.join(", ") : t("none")) : "—",
    alerts: v.current_alerts ? (v.current_alerts.length ? v.current_alerts.join(", ") : t("none")) : "—",
    pilot_high: unit(v.pilot_high_v, "V", 1), pilot_low: unit(v.pilot_low_v, "V", 1), prox: unit(v.prox_v, "V", 2),
    relay: unit(v.relay_k1_v ?? v.relay_coil_v, "V", 1) + (v.relay_k2_v != null ? " / " + unit(v.relay_k2_v, "V", 1) : ""),
    thermopile: unit(v.input_thermopile_uv, "µV", 0), session_s: v.session_s != null ? dur(v.session_s, true) : "—",
    logging: !app.log ? t("log_off") : d && d.down_since ? t("log_paused") : t("log_on", { n: app.flush_min }),
    db_size: app.log ? bytes(app.db_size) : "—", last_flush: app.log ? (app.last_flush ? dt(app.last_flush) : t("never")) : "—",
    retention: app.log ? app.retain_days + " " + t("days") : "—", pending: app.log ? String(app.pending) : "—",
    poll: app.poll_active ? `${nf(app.poll_active, 0)} ${t("u_s")} / ${nf(app.poll_idle, 0)} ${t("u_s")}` : "—",
    app_uptime: app.started ? dur(now - app.started) : "—", app_version: app.version || "—",
    ls_when: lastS ? dt(lastS.start) : "—", ls_energy: lastS ? kwh(lastS.energy_wh) : "—",
    ls_dur: lastS ? dur((lastS.end || lastS.upd) - lastS.start) : "—", ls_peak: lastS ? kw(lastS.peak_w) : "—",
    ls_charge: lastS ? dur(lastS.charge_s) : "—", ls_th: lastS ? unit(lastS.max_th, "°C", 1) : "—",
  };
}

function lastSeen(d) {
  if (!d.vts) return t("never_seen");
  return `${t("last_data")}: ${dt(d.vts)} (${t("ago", { d: dur(Date.now() / 1000 - d.vts) })})`;
}

function update() {
  const d = LIVE, vals = values(d);
  $$("[data-v]").forEach((el) => { const k = el.dataset.v; if (k in vals && el.textContent !== String(vals[k])) el.textContent = vals[k]; });
  const ok = !!(d && d.ok), v = (ok && d.vitals) || {}, w = (ok && d.wifi) || {}, st = stateOf(d);
  // connection chip
  const conn = $("#conn");
  conn.className = "conn " + (!SERVER_OK ? "bad" : ok ? "ok" : "warn");
  $("#conn-text").textContent = !SERVER_OK ? t("server_down") : ok ? t("live") + " · " + tm(d.vts) : d && d.down_since ? t("offline_short") : "";
  conn.title = d && d.vts ? t("updated") + ": " + tm(d.vts) : "";
  // hero
  const hi = $("#hero-icon");
  if (hi) {
    hi.style.setProperty("--c", cssVar(st.c)); hi.classList.toggle("pulse", !!st.pulse);
    $(".mdi", hi).className = "mdi " + st.icon;
  }
  const chip = (id, on, col) => { const c = $("#" + id); if (c) { c.classList.toggle("on", !!on); c.classList.toggle("off", !on); if (col) c.style.setProperty("--cc", cssVar(col)); } };
  chip("chip-vehicle", v.vehicle_connected, "--blue");
  chip("chip-contactor", v.contactor_closed, "--green");
  chip("chip-wifi", w.wifi_connected, "--blue");
  chip("chip-internet", w.internet, "--blue");
  const wi = $("#chip-wifi .mdi"); if (wi) wi.className = "mdi " + wifiIcon(w.wifi_rssi);
  // active tiles
  const on = { power: ok && d.power_w > 0, session_energy: v.vehicle_connected, vehicle_current: v.vehicle_current_a > 0.5,
    session_time: v.vehicle_connected, today: d && d.today_wh > 0, month: d && d.month_wh > 0, lifetime_energy: true,
    grid_voltage: v.grid_v > 0, grid_freq: v.grid_hz > 0, handle_temp: v.handle_temp_c != null, wifi: w.wifi_connected,
    charge_time: ok && d.session && d.session.charge_s > 0 };
  $$(".tile[data-tile]").forEach((el) => el.classList.toggle("on", !!on[el.dataset.tile]));
  // gauges
  gauge("g-power", d && d.ok ? (d.power_w || 0) / 1000 : null, 0, d ? d.max_kw : 11, kw(d && d.ok ? d.power_w : null), [[0, "--green"]]);
  gauge("g-handle", v.handle_temp_c, 0, 90, unit(v.handle_temp_c, "°C", 1), [[0, "--green"], [55, "--amber"], [65, "--red"]]);
  // phase bars
  const maxA = 32;
  [["a", v.currentA_a], ["b", v.currentB_a], ["c", v.currentC_a]].forEach(([p, a]) => {
    const b = $("#bar-" + p); if (b) b.style.width = Math.min(100, ((a || 0) / maxA) * 100) + "%";
  });
  // banner
  let banner = "";
  if (!SERVER_OK) banner += bar("mdi-server-network-off", t("server_down"));
  else if (d && !d.ok && d.down_since) {
    banner += bar("mdi-power-standby", t("off_banner"), esc(lastSeen(d) + " · " + t("off_hint")), "warn");
  }
  if (v.current_alerts && v.current_alerts.length) {
    for (const a of v.current_alerts) {
      const lab = ALERTS[a] ? ALERTS[a][LANG] : t("unknown_alert");
      banner += bar("mdi-alert", `${t("alert_active")}: ${esc(lab)}`, "#" + esc(a), "warn");
    }
  }
  if (d && d.demo) banner += bar("mdi-information-outline", t("demo"), "", "info");
  const bn = $("#banner"); if (bn.innerHTML !== banner) bn.innerHTML = banner;
  // raw json
  const raw = $("#raw");
  if (raw && raw.closest("details").open) {
    const obj = d ? { vitals: d.vitals, wifi_status: d.wifi, lifetime: d.lifetime, version: d.version } : {};
    raw.textContent = JSON.stringify(obj, null, 2);
  }
}
const bar = (icon, text, sub = "", cls = "") => `<div class="alert-bar ${cls}"><span class="mdi ${icon}"></span><div>${text}${sub ? `<small>${sub}</small>` : ""}</div></div>`;

function gauge(id, val, min, max, label, sev) {
  const el = $("#" + id); if (!el) return;
  const pct = val == null ? 0 : Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100));
  let col = sev[0][1]; for (const [th, c] of sev) if (val != null && val >= th) col = c;
  const p = $(".g-val", el);
  p.setAttribute("stroke-dasharray", `${pct} 100`); el.style.setProperty("--gc", cssVar(col));
  $(".g-text", el).textContent = label;
  $(".g-max", el).textContent = nf(max, max % 1 ? 1 : 0);
}

// ---------------------------------------------------------- HTML pieces ---
const tile = (k, icon, label, color = "--primary", big = false) =>
  `<div class="card tile${big ? " big" : ""}" data-tile="${k}" style="--tc:var(${color})"><div class="tile-icon"><span class="mdi ${icon}"></span></div>` +
  `<div class="tile-info"><div class="tile-name">${t(label)}</div><div class="tile-state" data-v="${k}">—</div></div></div>`;
const ent = (icon, label, k) => `<div class="ent"><span class="mdi ${icon}"></span><span class="name">${t(label)}</span><span class="val" data-v="${k}">—</span></div>`;
const card = (title, icon, body, extra = "") =>
  `<div class="card ${extra}"><div class="card-header"><span class="mdi ${icon}"></span>${title}</div><div class="card-body">${body}</div></div>`;
const gaugeHTML = (id, label) =>
  `<div class="card gauge" id="${id}"><svg viewBox="-50 -47 100 54"><path class="g-bg" d="M -40 0 A 40 40 0 0 1 40 0"/>` +
  `<path class="g-val" d="M -40 0 A 40 40 0 0 1 40 0" pathLength="100" stroke-dasharray="0 100"/>` +
  `<text class="g-text" x="0" y="-4">—</text><text class="g-min" x="-40" y="10">0</text><text class="g-max" x="40" y="10"></text></svg>` +
  `<div class="g-name">${t(label)}</div></div>`;
const rangesHTML = (id, cur, keys) =>
  `<div class="ranges" id="${id}">${keys.map((k) => `<button type="button" data-r="${k}" class="${k === cur ? "active" : ""}">${t("r_" + k)}</button>`).join("")}</div>`;
function chartCard(id, title, icon, preset, extraHead = "", tall = false) {
  return `<div class="card"><div class="card-header"><span class="mdi ${icon}"></span>${title}<span class="spacer"></span>${extraHead}</div>` +
    legendHTML(id, PRESETS[preset].series) + `<div class="chart${tall ? " tall" : ""}" id="${id}"></div></div>`;
}
let ACTIVE = []; // charts of the current view
function mkChart(id, preset) {
  const el = $("#" + id); if (!el) return null;
  const c = new LineChart(el, PRESETS[preset]); c.id = id; bindLegend(document, c); ACTIVE.push(c); return c;
}

// ---------------------------------------------------------------- views ---
const TABS = [
  ["overview", "mdi-view-dashboard-outline", "tab_overview"],
  ["history", "mdi-chart-line", "tab_history"],
  ["sessions", "mdi-format-list-bulleted", "tab_sessions"],
  ["device", "mdi-information-outline", "tab_device"],
];
let LAST_SESSION = null;

function renderTabs() {
  $("#tabs").innerHTML = TABS.map(([k, icon, label]) =>
    `<button type="button" class="tab${VIEW === k ? " active" : ""}" data-tab="${k}"><span class="mdi ${icon}"></span><span>${t(label)}</span></button>`).join("");
  $$(".tab").forEach((b) => (b.onclick = () => { location.hash = b.dataset.tab; }));
  $("#btn-lang").textContent = LANG.toUpperCase();
  $("#btn-lang").title = t("lang_title");
  document.documentElement.lang = LANG;
}

function renderAll() {
  ACTIVE.forEach((c) => c.destroy()); ACTIVE = [];
  tip.hidden = true;
  renderTabs(); applyTheme();
  const view = $("#view");
  if (VIEW === "history") view.innerHTML = historyView();
  else if (VIEW === "sessions") view.innerHTML = sessionsView();
  else if (VIEW === "device") view.innerHTML = deviceView();
  else { VIEW = "overview"; view.innerHTML = overviewView(); }
  if (VIEW === "overview") initOverview();
  if (VIEW === "history") initHistory();
  if (VIEW === "sessions") loadSessions();
  if (VIEW === "device") initDevice();
  update();
}
window.addEventListener("hashchange", () => { VIEW = location.hash.slice(1) || "overview"; renderAll(); });

function overviewView() {
  return `<div class="sections">
  <div class="section">
    <div class="sec-title"><span class="mdi mdi-ev-station"></span>${t("sec_status")}</div>
    <div class="card hero">
      <div class="hero-top"><div class="hero-icon" id="hero-icon"><span class="mdi"></span></div>
        <div><div class="hero-title" data-v="state">—</div><div class="hero-sub" data-v="state_sub"></div></div></div>
      <div class="chips">
        <span class="chip" id="chip-vehicle"><span class="mdi mdi-car-electric"></span><span>${t("vehicle")}: <span data-v="vehicle"></span></span></span>
        <span class="chip" id="chip-contactor"><span class="mdi mdi-electric-switch-closed"></span><span>${t("contactor")}: <span data-v="contactor"></span></span></span>
        <span class="chip" id="chip-wifi"><span class="mdi mdi-wifi"></span><span data-v="wifi"></span></span>
        <span class="chip" id="chip-internet"><span class="mdi mdi-web"></span><span>${t("internet")}</span></span>
      </div>
    </div>
    <div class="grid2">
      ${tile("power", "mdi-flash", "power", "--amber", true)}
      ${tile("session_energy", "mdi-battery-charging", "session_energy", "--green", true)}
      ${tile("vehicle_current", "mdi-current-ac", "vehicle_current", "--primary")}
      ${tile("session_time", "mdi-timer-outline", "session_time", "--blue")}
      ${tile("charge_time", "mdi-timer-play-outline", "charge_time", "--green")}
      ${tile("handle_temp", "mdi-thermometer", "handle_temp", "--amber")}
    </div>
  </div>
  <div class="section">
    <div class="sec-title"><span class="mdi mdi-gauge"></span>${t("sec_live")}</div>
    <div class="grid2">${gaugeHTML("g-power", "power")}${gaugeHTML("g-handle", "handle_temp")}</div>
    <div class="card"><div class="card-header"><span class="mdi mdi-sine-wave"></span>${t("phases")}<span class="spacer"></span><span class="sub" data-v="phases_n"></span></div>
      <div class="card-body"><table class="ptable">
        <tr><th>${t("phase")}</th><th>${t("voltage")}</th><th>${t("current")}</th><th>${t("power")}</th></tr>
        ${["a", "b", "c"].map((p, i) => `<tr><td><span class="ph"><i style="background:${["#e53935", "#8e24aa", "#1e88e5"][i]}"></i>L${i + 1}</span></td><td data-v="v${p}"></td>
          <td><span data-v="i${p}"></span><div class="bar"><div id="bar-${p}" style="--pc:${["#e53935", "#8e24aa", "#1e88e5"][i]}"></div></div></td><td data-v="p${p}"></td></tr>`).join("")}
        <tr><td><span class="ph"><i style="background:var(--grey)"></i>N</span></td><td>—</td><td data-v="in"></td><td></td></tr>
      </table>
      <div class="foot"><span>${t("grid_voltage")}: <b data-v="grid_voltage"></b></span><span>${t("grid_freq")}: <b data-v="grid_freq"></b></span></div></div></div>
  </div>
  <div class="section wide">
    <div class="sec-title"><span class="mdi mdi-chart-areaspline"></span>${t("sec_graphs")}<span class="spacer"></span>${rangesHTML("ov-ranges", OV_RANGE, ["1h", "6h", "24h", "7d"])}</div>
    ${chartCard("c-power", t("power"), "mdi-flash", "power", "", true)}
    ${chartCard("c-temps", t("temps"), "mdi-thermometer", "temps")}
  </div>
  <div class="section">
    <div class="sec-title"><span class="mdi mdi-lightning-bolt"></span>${t("sec_energy")}</div>
    <div class="grid2">
      ${tile("today", "mdi-calendar-today", "today", "--primary")}
      ${tile("month", "mdi-calendar-month", "this_month", "--primary")}
    </div>
    ${tile("lifetime_energy", "mdi-counter", "lifetime_energy", "--primary")}
    ${card(t("last_session"), "mdi-history",
      ent("mdi-calendar-clock", "start", "ls_when") + ent("mdi-battery-charging", "energy", "ls_energy") +
      ent("mdi-timer-outline", "duration", "ls_dur") + ent("mdi-timer-play-outline", "charge_time", "ls_charge") +
      ent("mdi-flash", "peak_power", "ls_peak") + ent("mdi-thermometer-high", "max_handle", "ls_th"))}
    ${card(t("temps"), "mdi-thermometer",
      ent("mdi-thermometer", "handle_temp", "handle_temp") + ent("mdi-expansion-card", "pcb_temp", "pcb_temp") + ent("mdi-chip", "mcu_temp", "mcu_temp"))}
  </div>
</div>`;
}

let ovTimer = null;
function initOverview() {
  const cp = mkChart("c-power", "power"), ct = mkChart("c-temps", "temps");
  const load = async () => {
    const h = RANGES[OV_RANGE], now = Date.now() / 1000;
    try {
      const d = await api(`/api/history?h=${h}&points=500`);
      cp && cp.set(d, now - h * 3600, now); ct && ct.set(d, now - h * 3600, now);
    } catch (e) { /* shown by the connection chip */ }
  };
  $$("#ov-ranges button").forEach((b) => (b.onclick = () => {
    OV_RANGE = b.dataset.r; localStorage.setItem("wc-ovr", OV_RANGE);
    $$("#ov-ranges button").forEach((x) => x.classList.toggle("active", x === b)); load();
  }));
  load();
  clearInterval(ovTimer);
  ovTimer = setInterval(() => { if (VIEW === "overview" && !document.hidden) load(); }, 15000);
  api("/api/sessions?limit=2").then((s) => {
    LAST_SESSION = s.find((x) => !x.open) || null; update();
  }).catch(() => {});
}

function historyView() {
  const r = rangesHTML("h-ranges", HIST_RANGE, Object.keys(RANGES));
  return `<div class="sec-title"><span class="mdi mdi-chart-line"></span>${t("tab_history")}<span class="spacer"></span>${r}</div>
  <div class="cards">
    <div class="full">${chartCard("h-power", t("power"), "mdi-flash", "power", "", true)}</div>
    ${chartCard("h-currents", t("currents"), "mdi-current-ac", "currents")}
    ${chartCard("h-voltages", t("voltages"), "mdi-sine-wave", "voltages")}
    ${chartCard("h-temps", t("temps"), "mdi-thermometer", "temps")}
    ${chartCard("h-freq", t("grid_freq"), "mdi-waveform", "freq")}
    ${chartCard("h-rssi", t("wifi_signal"), "mdi-wifi", "rssi")}
    <div class="card"><div class="card-header"><span class="mdi mdi-chart-bar"></span>${t("daily_energy")}<span class="spacer"></span>
      <span class="sub" id="daily-sum"></span></div><div class="chart" id="h-daily" style="margin-bottom:10px"></div></div>
  </div>`;
}
let histTimer = null;
function initHistory() {
  const ids = [["h-power", "power"], ["h-currents", "currents"], ["h-voltages", "voltages"], ["h-temps", "temps"], ["h-freq", "freq"], ["h-rssi", "rssi"]];
  const charts = ids.map(([id, p]) => mkChart(id, p));
  const bars = new BarChart($("#h-daily")); ACTIVE.push(bars);
  const load = async () => {
    const h = RANGES[HIST_RANGE], now = Date.now() / 1000;
    try {
      const d = await api(`/api/history?h=${h}&points=700`);
      charts.forEach((c) => c && c.set(d, now - h * 3600, now));
    } catch (e) {}
    try {
      const days = await api("/api/daily?days=30");
      bars.set(days.map((x) => {
        const dd = new Date(x.day + "T12:00:00");
        return { v: x.wh / 1000, sessions: x.sessions, label: dd.toLocaleDateString(locale(), { day: "2-digit", month: "2-digit" }),
          title: dd.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" }) };
      }));
      const tot = days.reduce((a, x) => a + x.wh, 0);
      $("#daily-sum").textContent = `${t("total")}: ${kwh(tot, 1)} · ${t("per_day")}: ${kwh(tot / days.length, 2)}`;
    } catch (e) {}
  };
  $$("#h-ranges button").forEach((b) => (b.onclick = () => {
    HIST_RANGE = b.dataset.r; localStorage.setItem("wc-hr", HIST_RANGE);
    $$("#h-ranges button").forEach((x) => x.classList.toggle("active", x === b)); load();
  }));
  load();
  clearInterval(histTimer);
  histTimer = setInterval(() => { if (VIEW === "history" && !document.hidden) load(); }, 60000);
}

function sessionsView() {
  return `<div class="sec-title"><span class="mdi mdi-format-list-bulleted"></span>${t("tab_sessions")}<span class="spacer"></span>
    <a class="btn" href="/api/sessions.csv"><span class="mdi mdi-download"></span>${t("export_csv")}</a></div>
  <div class="grid3" id="sess-sum" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr));margin-bottom:12px"></div>
  <div class="card"><div class="tbl-wrap" id="sess-tbl"><div class="empty">${t("st_loading")}</div></div></div>`;
}
async function loadSessions() {
  let list = [];
  try { list = await api("/api/sessions?limit=500"); } catch (e) {}
  const done = list.filter((s) => !s.open);
  const totE = done.reduce((a, s) => a + (s.energy_wh || 0), 0), totC = done.reduce((a, s) => a + (s.charge_s || 0), 0);
  const sumTile = (icon, label, val, col) => `<div class="card tile on big" style="--tc:var(${col})"><div class="tile-icon"><span class="mdi ${icon}"></span></div><div class="tile-info"><div class="tile-name">${t(label)}</div><div class="tile-state">${val}</div></div></div>`;
  $("#sess-sum").innerHTML = sumTile("mdi-counter", "sessions_count", nf(done.length, 0), "--primary") +
    sumTile("mdi-lightning-bolt", "total_energy", kwh(totE, 1), "--amber") +
    sumTile("mdi-chart-bell-curve", "avg_energy", kwh(done.length ? totE / done.length : null, 2), "--green") +
    sumTile("mdi-timer-outline", "total_charge_time", dur(totC), "--blue");
  if (!list.length) { $("#sess-tbl").innerHTML = `<div class="empty">${t("no_sessions")}</div>`; return; }
  $("#sess-tbl").innerHTML = `<table class="tbl"><thead><tr><th>${t("start")}</th><th>${t("end")}</th><th class="num">${t("duration")}</th>
    <th class="num">${t("charge_time")}</th><th class="num">${t("energy")}</th><th class="num">${t("peak_power")}</th>
    <th class="num">${t("max_handle")}</th><th class="num">${t("avg_voltage")}</th></tr></thead><tbody>` +
    list.map((s, i) => `<tr class="row" data-i="${i}"><td>${dt(s.start)}</td><td>${s.open ? `<span class="tag">${t("in_progress")}</span>` : dt(s.end, { hour: "2-digit", minute: "2-digit" })}</td>
      <td class="num">${dur((s.end || s.upd) - s.start)}</td><td class="num">${dur(s.charge_s)}</td><td class="num">${kwh(s.energy_wh)}</td>
      <td class="num">${kw(s.peak_w)}</td><td class="num">${unit(s.max_th, "°C", 1)}</td><td class="num">${unit(s.avg_v, "V", 1)}</td></tr>`).join("") +
    "</tbody></table>";
  $$("#sess-tbl tr.row").forEach((tr) => (tr.onclick = async () => {
    const nx = tr.nextElementSibling;
    if (nx && nx.classList.contains("detail")) { const c = ACTIVE.find((x) => x.el === $(".chart", nx)); if (c) { c.destroy(); ACTIVE = ACTIVE.filter((x) => x !== c); } nx.remove(); return; }
    const s = list[+tr.dataset.i], id = "sc-" + s.start;
    const row = document.createElement("tr"); row.className = "detail";
    row.innerHTML = `<td colspan="8">${legendHTML(id, PRESETS.power.series.concat(PRESETS.temps.series.slice(0, 1)))}<div class="chart" id="${id}"></div></td>`;
    tr.after(row);
    const c = new LineChart($("#" + id), { series: [{ ...S("p", "power", "kW", 2), fill: true }, S("th", "handle_temp", "°C", 1)], timeline: true, yMin: 0 });
    c.id = id; ACTIVE.push(c); bindLegend(row, c);
    // Power (kW) and temperature (°C) share one axis: both land in the 0..~60 range poorly, so scale power to kW in data.
    const from = s.start - 120, to = (s.end || s.upd || Date.now() / 1000) + 120;
    try {
      const d = await api(`/api/history?from=${Math.floor(from)}&to=${Math.ceil(to)}&points=500`);
      const pi = d.cols.indexOf("p"); d.rows.forEach((r) => { if (r[pi] != null) r[pi] = r[pi] / 1000; });
      c.opts.series[0].unit = "kW"; c.set(d, from, to);
    } catch (e) {}
  }));
}

function deviceView() {
  return `<div class="cards">
    ${card(t("device_info"), "mdi-ev-station",
      ent("mdi-identifier", "serial", "serial") + ent("mdi-tag-outline", "part_number", "part_number") +
      ent("mdi-chip", "firmware", "firmware") + ent("mdi-source-branch", "git_branch", "git_branch") +
      ent("mdi-cloud-outline", "web_service", "web_service") + ent("mdi-ip-network-outline", "host", "host") +
      ent("mdi-clock-outline", "uptime", "uptime"))}
    ${card(t("wifi"), "mdi-wifi",
      ent("mdi-wifi", "ssid", "ssid") + ent("mdi-lan-connect", "connected", "wifi_connected") + ent("mdi-web", "internet", "internet") +
      ent("mdi-signal", "rssi", "rssi") + ent("mdi-signal-distance-variant", "snr", "snr") +
      ent("mdi-percent-outline", "signal_strength", "signal_strength") + ent("mdi-ip-outline", "ip", "ip") + ent("mdi-network-outline", "mac", "mac"))}
    ${card(t("lifetime"), "mdi-counter",
      ent("mdi-lightning-bolt", "lifetime_energy", "lifetime_energy") + ent("mdi-play-circle-outline", "charge_starts", "charge_starts") +
      ent("mdi-power-plug-outline", "connector_cycles", "connector_cycles") + ent("mdi-electric-switch", "contactor_cycles", "contactor_cycles") +
      ent("mdi-electric-switch-closed", "contactor_cycles_loaded", "contactor_cycles_loaded") +
      ent("mdi-timer-outline", "charging_time_total", "charging_time_total") + ent("mdi-thermometer-alert", "thermal_foldbacks", "thermal_foldbacks") +
      ent("mdi-alert-outline", "alert_count", "alert_count") + ent("mdi-thermometer-low", "avg_startup_temp", "avg_startup_temp"))}
    ${card(t("sec_live"), "mdi-flash",
      ent("mdi-flash", "power", "power") + ent("mdi-current-ac", "vehicle_current", "vehicle_current") +
      ent("mdi-sine-wave", "grid_voltage", "grid_voltage") + ent("mdi-waveform", "grid_freq", "grid_freq3") +
      ent("mdi-alpha-a-circle-outline", "L1", "va") + ent("mdi-alpha-b-circle-outline", "L2", "vb") + ent("mdi-alpha-c-circle-outline", "L3", "vc") +
      ent("mdi-current-ac", "L1", "ia") + ent("mdi-current-ac", "L2", "ib") + ent("mdi-current-ac", "L3", "ic") + ent("mdi-current-ac", "neutral", "in") +
      ent("mdi-battery-charging", "session_energy", "session_energy") +
      ent("mdi-thermometer", "handle_temp", "handle_temp") + ent("mdi-expansion-card", "pcb_temp", "pcb_temp") + ent("mdi-chip", "mcu_temp", "mcu_temp"))}
    ${card(t("diagnostics"), "mdi-stethoscope",
      ent("mdi-state-machine", "evse_state", "evse_state") + ent("mdi-cog-outline", "config_status", "config_status") +
      ent("mdi-help-circle-outline", "not_ready", "not_ready") + ent("mdi-alert-circle-outline", "alerts", "alerts") +
      ent("mdi-car-electric", "vehicle", "vehicle") + ent("mdi-electric-switch-closed", "contactor", "contactor") +
      ent("mdi-timer-sand", "session_s", "session_s") +
      ent("mdi-arrow-up-bold-outline", "pilot_high", "pilot_high") + ent("mdi-arrow-down-bold-outline", "pilot_low", "pilot_low") +
      ent("mdi-ray-vertex", "prox", "prox") + ent("mdi-electric-switch", "relay", "relay") + ent("mdi-thermometer-lines", "thermopile", "thermopile"))}
    ${card(t("app"), "mdi-application-cog-outline",
      ent("mdi-tag-outline", "app_version", "app_version") + ent("mdi-database-outline", "logging", "logging") +
      ent("mdi-harddisk", "db_size", "db_size") + ent("mdi-content-save-outline", "last_flush", "last_flush") +
      ent("mdi-tray-full", "pending", "pending") + ent("mdi-calendar-range", "retention", "retention") +
      ent("mdi-update", "poll", "poll") + ent("mdi-clock-outline", "app_uptime", "app_uptime"))}
    <div class="card full"><div class="card-header"><span class="mdi mdi-format-list-text"></span>${t("events")}</div><div class="card-body log" id="events"></div></div>
    <details class="card full" id="raw-box"><summary><span class="mdi mdi-code-json"></span>${t("raw")}<span class="mdi mdi-chevron-down chev"></span></summary>
      <div class="card-body"><pre class="raw" id="raw"></pre></div></details>
  </div>`;
}
const EV_ICON = {
  app_start: ["mdi-play-circle-outline", "--primary"], session_start: ["mdi-power-plug", "--blue"], session_end: ["mdi-power-plug-off", "--grey"],
  charging_start: ["mdi-battery-charging", "--green"], charging_stop: ["mdi-battery-outline", "--grey"], state: ["mdi-state-machine", "--text2"],
  reboot: ["mdi-restart", "--amber"], unreachable: ["mdi-power-standby", "--grey"], recovered: ["mdi-power", "--green"],
  alert_on: ["mdi-alert", "--amber"], alert_off: ["mdi-check-circle-outline", "--green"], wifi_down: ["mdi-wifi-off", "--red"],
  wifi_up: ["mdi-wifi", "--green"], internet_down: ["mdi-web-off", "--red"], internet_up: ["mdi-web", "--green"],
};
function evDetail(e) {
  const d = e.detail || {};
  if (e.kind === "state") return `${d.from ?? "?"} (${EVSE[LANG][d.from] || "?"}) → ${d.to ?? "?"} (${EVSE[LANG][d.to] || "?"})`;
  if (e.kind === "session_end") return kwh(d.energy_wh) + (d.reason === "charger_off" ? " · " + t("reason_off") : "");
  if (e.kind === "alert_on" || e.kind === "alert_off") return "#" + d.code + (ALERTS[d.code] ? " · " + ALERTS[d.code][LANG] : "");
  if (e.kind === "recovered") return dur(d.down_s, true);
  if (e.kind === "unreachable") return "";
  if (e.kind === "app_start") return "v" + (d.version || "");
  return "";
}
async function initDevice() {
  $("#raw-box").addEventListener("toggle", update);
  try {
    const evs = await api("/api/events?limit=300");
    $("#events").innerHTML = evs.length ? evs.map((e) => {
      const [icon, c] = EV_ICON[e.kind] || ["mdi-information-outline", "--text2"];
      const det = evDetail(e);
      return `<div class="log-item" style="--c:var(${c})"><span class="mdi ${icon}"></span><div><div>${esc(t("ev_" + e.kind))}${det ? ` <span class="muted">· ${esc(det)}</span>` : ""}</div>` +
        `<div class="t">${dt(e.ts, { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit" })}</div></div></div>`;
    }).join("") : `<div class="empty">${t("no_data")}</div>`;
  } catch (e) {}
}

// ----------------------------------------------------------------- loop ---
let busy = false;
async function tick() {
  if (busy || document.hidden) return;
  busy = true;
  try { LIVE = await api("/api/live"); SERVER_OK = true; } catch (e) { SERVER_OK = false; }
  busy = false;
  update();
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(); });
renderAll();
tick();
setInterval(tick, 2000);
