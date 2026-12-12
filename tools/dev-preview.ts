// Frontend preview without Python or a charger: serves ../static and fakes the API.
//   deno run --allow-net --allow-read tools/dev-preview.ts
//   open http://localhost:8099/   (GET /mock/toggle switches the "charger off" state)
// The data is synthetic and only roughly shaped like the real server's responses.
const STATIC = Deno.args[0] ?? decodeURIComponent(new URL("../static", import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, "$1");
const now = () => Date.now() / 1000;
const t0 = now();
let OFF = false;
function st(ts: number) { const p = ((ts - t0 + 600) % 1200 + 1200) % 1200; return p < 240 ? 0 : p < 300 ? 1 : p < 1020 ? 2 : 1; }
function row(ts: number) {
  const s = st(ts), a = s === 2 ? 16 + Math.random() * .3 : 0, gv = 229 + Math.random() * 2;
  return [ts, s === 2 ? 3 * gv * a : 0, a, a, a, a, .1, s === 2 ? gv : 1, s === 2 ? gv : 0, s === 2 ? gv : 2, gv, 50 + (Math.random() - .5) * .06,
    22 + (s === 2 ? 15 : 0) + Math.random(), 25 + (s === 2 ? 8 : 0), 31 + (s === 2 ? 9 : 0), -62 - Math.random() * 4, s];
}
const SERIES = ["p", "iv", "ia", "ib", "ic", "ineu", "va", "vb", "vc", "gv", "hz", "th", "tp", "tm", "rssi"];
function live() {
  const r = row(now()), s = r[16] as number;
  return {
    ts: now(), vts: now(), ok: true, error: null, host: "192.168.1.50", demo: true, power_w: r[1], phases: 3, st: s, max_kw: 11,
    vitals: { contactor_closed: s === 2, vehicle_connected: s > 0, session_s: s ? 1234 : 0, grid_v: r[10], grid_hz: r[11], vehicle_current_a: r[2],
      currentA_a: r[3], currentB_a: r[4], currentC_a: r[5], currentN_a: .1, voltageA_v: r[7], voltageB_v: r[8], voltageC_v: r[9], relay_coil_v: 11.9,
      pcba_temp_c: r[13], handle_temp_c: r[12], mcu_temp_c: r[14], uptime_s: 1036800, input_thermopile_uv: -151, prox_v: 1.5, pilot_high_v: 8.9,
      pilot_low_v: -11.9, session_energy_wh: s ? 5230 : 0, config_status: 5, evse_state: s === 2 ? 11 : s ? 4 : 1, current_alerts: [], evse_not_ready_reasons: [] },
    wifi: { wifi_ssid: "RXZBZ2k=", wifi_ssid_text: "EvAgi", wifi_signal_strength: 74, wifi_rssi: -63, wifi_snr: 29, wifi_connected: true, wifi_infra_ip: "192.168.1.50", internet: true, wifi_mac: "98:ED:5C:00:00:00" },
    lifetime: { contactor_cycles: 680, contactor_cycles_loaded: 34, alert_count: 1603, thermal_foldbacks: 0, avg_startup_temp: 27.8, charge_starts: 680, energy_wh: 2734298, connector_cycles: 322, uptime_s: 1036800, charging_time_s: 1835002 },
    version: { firmware_version: "25.10.2", git_branch: "HEAD", part_number: "1529455-02-F", serial_number: "PGT00000000000", web_service: "h3-hermes-prd.sn.tesla.services" },
    session: s ? { start: now() - 1234, end: null, upd: now(), energy_wh: 5230, charge_s: 900, peak_w: 11100, max_th: 37.2, avg_v: 229.4, phases: 3 } : null,
    app: { version: "1.0.0", started: t0 - 7200, log: true, flush_min: 15, retain_days: 180, last_flush: now() - 300, pending: 4, db_size: 1843200, db_path: "/var/lib/wcinfo/wcinfo.db", poll_active: 2, poll_idle: 5 },
    today_wh: 12450, month_wh: 184300,
  };
}
function history(q: URLSearchParams) {
  const to = q.has("from") ? +q.get("to")! : now(), from = q.has("from") ? +q.get("from")! : to - +(q.get("h") || 24) * 3600;
  const pts = +(q.get("points") || 600), step = Math.max(5, (to - from) / pts), rows = [];
  for (let ts = from; ts < to; ts += step) rows.push(row(ts));
  return { cols: ["ts", ...SERIES, "st"], rows };
}
const sessions = () => Array.from({ length: 12 }, (_, i) => ({ start: Math.floor(now() - 86400 * (i * 1.7 + .3)), end: Math.floor(now() - 86400 * (i * 1.7 + .3) + 5 * 3600), upd: 0,
  energy_wh: 8000 + Math.random() * 20000, charge_s: 3 * 3600, peak_w: 11000, max_th: 38 + Math.random() * 6, avg_v: 229.8, phases: 3, open: false }));
const daily = () => Array.from({ length: 30 }, (_, i) => { const d = new Date(Date.now() - (29 - i) * 86400000); return { day: d.toISOString().slice(0, 10), wh: Math.random() < .4 ? 0 : Math.random() * 30000, sessions: 1 }; });
const events = () => [{ ts: now() - 60, kind: "charging_start", detail: null }, { ts: now() - 90, kind: "state", detail: { from: 4, to: 11 } },
  { ts: now() - 120, kind: "session_start", detail: {} }, { ts: now() - 4000, kind: "session_end", detail: { energy_wh: 12345 } }, { ts: now() - 9000, kind: "app_start", detail: { version: "1.0.0" } }];
const MIME: Record<string, string> = { html: "text/html", js: "text/javascript", css: "text/css", svg: "image/svg+xml", webmanifest: "application/manifest+json" };
Deno.serve({ port: 8099 }, async (req) => {
  const u = new URL(req.url), p = u.pathname, j = (o: unknown) => Response.json(o);
  if (p === "/mock/toggle") { OFF = !OFF; return j({ OFF }); }
  if (p === "/api/live") { const l: any = live(); if (OFF) { l.ok = false; l.down_since = now() - 600; l.vts = now() - 610; l.st = 0; l.power_w = 0; l.session = null; } return j(l); }
  if (p === "/api/history") return j(history(u.searchParams));
  if (p === "/api/sessions") return j(sessions());
  if (p === "/api/daily") return j(daily());
  if (p === "/api/events") return j(events());
  if (p.startsWith("/mdi/")) return Response.redirect("https://cdn.jsdelivr.net/npm/@mdi/font@7.4.47/" + p.slice(5), 302);
  const f = p === "/" ? "/index.html" : p;
  try { return new Response(await Deno.readFile(STATIC + f), { headers: { "content-type": MIME[f.split(".").pop()!] || "application/octet-stream" } }); }
  catch { return new Response("nf", { status: 404 }); }
});
