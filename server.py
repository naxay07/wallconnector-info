#!/usr/bin/env python3
# Copyright (C) 2026 naxay07
# SPDX-License-Identifier: GPL-3.0-or-later
"""WC Info - lightweight local dashboard for the Tesla Wall Connector Gen 3.

Standard library only (Python 3.9+). Polls the charger's local API, keeps recent
history in RAM and writes a sparse, batched log to SQLite so a cheap SD card
survives: one small transaction every WC_FLUSH_MIN minutes, nothing in between.
"""
import base64
import gzip
import json
import math
import os
import random
import re
import signal
import sqlite3
import sys
import threading
import time
import urllib.request
from collections import deque
from datetime import datetime
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

VERSION = "1.0.0"


def env(key, default):
    return os.environ.get(key, default).strip()


HOST = env("WC_HOST", "")
for _p in ("http://", "https://"):
    if HOST.startswith(_p):
        HOST = HOST[len(_p):]
HOST = HOST.rstrip("/")
DEMO = HOST.lower() == "demo"
BIND = env("WC_BIND", "0.0.0.0")
PORT = int(env("WC_PORT", "80"))
DB_PATH = env("WC_DB", "/var/lib/wcinfo/wcinfo.db")
LOG_ENABLED = env("WC_LOG", "1").lower() not in ("0", "false", "no", "off", "")
FLUSH_MIN = max(1, int(env("WC_FLUSH_MIN", "15")))
RETAIN_DAYS = max(1, int(env("WC_RETAIN_DAYS", "180")))
POLL_ACTIVE = max(1.0, float(env("WC_POLL_ACTIVE", "2")))
POLL_IDLE = max(1.0, float(env("WC_POLL_IDLE", "5")))
MAX_KW = float(env("WC_MAX_KW", "0"))  # 0 = auto (11 kW three-phase, 7.4 kW single)
STATIC = os.path.join(os.path.dirname(os.path.abspath(__file__)), "static")
MDI_CDN = "https://cdn.jsdelivr.net/npm/@mdi/font@7.4.47"

# Per-sample series: power, vehicle current, phase currents, neutral, phase volts,
# grid volts / Hz, handle / PCB / MCU temperature, Wi-Fi RSSI.
SERIES = ["p", "iv", "ia", "ib", "ic", "ineu", "va", "vb", "vc",
          "gv", "hz", "th", "tp", "tm", "rssi"]
VKEYS = {"iv": "vehicle_current_a", "ia": "currentA_a", "ib": "currentB_a",
         "ic": "currentC_a", "ineu": "currentN_a", "va": "voltageA_v",
         "vb": "voltageB_v", "vc": "voltageC_v", "gv": "grid_v", "hz": "grid_hz",
         "th": "handle_temp_c", "tp": "pcba_temp_c", "tm": "mcu_temp_c"}
STOP = threading.Event()
LOCK = threading.RLock()
DBLOCK = threading.Lock()


def log(*a):
    print(time.strftime("%Y-%m-%d %H:%M:%S"), *a, file=sys.stderr, flush=True)


def num(x):
    if isinstance(x, bool) or not isinstance(x, (int, float)):
        return None
    if isinstance(x, float) and not math.isfinite(x):
        return None
    return x


def sanitize(o):
    """Replace NaN/inf anywhere with None so the output is valid JSON."""
    if isinstance(o, float) and not math.isfinite(o):
        return None
    if isinstance(o, dict):
        return {k: sanitize(v) for k, v in o.items()}
    if isinstance(o, list):
        return [sanitize(v) for v in o]
    return o


# The firmware sometimes emits a bare `nan` token, which is not JSON.
NAN_RE = re.compile(r"(?<=[:\[,])(\s*)-?(?:nan|NaN|inf|Infinity)\b")


# --------------------------------------------------------------------------- #
# Demo charger (WC_HOST=demo): a 22-minute idle -> plug -> charge -> done -> off cycle.
# --------------------------------------------------------------------------- #
class Sim:
    def __init__(self):
        self.t0 = time.time()
        self.boot = time.time() - 86400 * 12
        self.lt_wh = 2734298.0

    def phase(self):
        t = (time.time() - self.t0 + 200) % 1320
        if t < 240:
            return "idle", t
        if t < 300:
            return "connected", t - 240
        if t < 1020:
            return "charging", t - 300
        if t < 1140:
            return "complete", t - 1020
        return "off", t - 1140  # switched off at the breaker for 3 minutes

    def vitals(self):
        name, into = self.phase()
        conn = name != "idle"
        chg = name == "charging"
        amps = (16.0 if into > 20 else 16.0 * into / 20) if chg else 0.0
        gv = 229 + random.uniform(-1.5, 1.5)
        sess_s = 0
        if conn:
            sess_s = int({"connected": into, "charging": 60 + into,
                          "complete": 780 + into}[name])
        e = 0.0
        if name == "charging":
            e = 3 * 230 * 16 * into / 3600
        elif name == "complete":
            e = 3 * 230 * 16 * 720 / 3600
        th = 22 + (min(into, 600) / 600 * 18 if chg else 0) + random.uniform(-.3, .3)
        ph = lambda: round(amps + random.uniform(-.2, .2), 1) if chg else 0.0
        vv = lambda: round(gv + random.uniform(-1, 1), 1) if chg else round(random.uniform(0, 2.5), 1)
        return {
            "contactor_closed": chg, "vehicle_connected": conn, "session_s": sess_s,
            "grid_v": round(gv, 1), "grid_hz": round(50 + random.uniform(-.04, .04), 3),
            "vehicle_current_a": round(amps, 1),
            "currentA_a": ph(), "currentB_a": ph(), "currentC_a": ph(),
            "currentN_a": round(random.uniform(0, .3), 1),
            "voltageA_v": vv(), "voltageB_v": vv(), "voltageC_v": vv(),
            "relay_coil_v": 11.9, "pcba_temp_c": round(24 + (8 if chg else 0) + random.uniform(-.4, .4), 1),
            "handle_temp_c": round(th, 1),
            "mcu_temp_c": round(30 + (9 if chg else 0) + random.uniform(-.4, .4), 1),
            "uptime_s": int(time.time() - self.boot), "input_thermopile_uv": -151,
            "prox_v": 1.5 if conn else 0.0, "pilot_high_v": 8.9 if chg else 11.9,
            "pilot_low_v": -11.9 if conn else 11.9, "session_energy_wh": round(e, 1),
            "config_status": 5, "evse_state": {"idle": 1, "connected": 4, "charging": 11, "complete": 9}[name],
            "current_alerts": [], "evse_not_ready_reasons": [1] if conn and not chg else [],
        }

    def get(self, ep):
        if self.phase()[0] == "off":
            raise ConnectionRefusedError("demo charger is switched off")
        if ep == "vitals":
            return self.vitals()
        if ep == "lifetime":
            return {"contactor_cycles": 680, "contactor_cycles_loaded": 34, "alert_count": 1603,
                    "thermal_foldbacks": 0, "avg_startup_temp": 27.8, "charge_starts": 680,
                    "energy_wh": int(self.lt_wh + (time.time() - self.t0) * 1.5),
                    "connector_cycles": 322, "uptime_s": int(time.time() - self.boot),
                    "charging_time_s": 1835002}
        if ep == "version":
            return {"firmware_version": "25.10.2+demo", "git_branch": "HEAD",
                    "part_number": "1529455-02-F", "serial_number": "PGT00000000000",
                    "web_service": "h3-hermes-prd.sn.tesla.services"}
        if ep == "wifi_status":
            rssi = random.randint(-66, -60)
            return {"wifi_ssid": base64.b64encode(b"EvAgi").decode(),
                    "wifi_signal_strength": max(0, min(100, 2 * (rssi + 100))),
                    "wifi_rssi": rssi, "wifi_snr": rssi + 92, "wifi_connected": True,
                    "wifi_infra_ip": "192.168.1.50", "internet": True,
                    "wifi_mac": "98:ED:5C:00:00:00"}
        raise ValueError(ep)


SIM = Sim() if DEMO else None


def fetch(ep, timeout=6):
    if DEMO:
        return SIM.get(ep)
    req = urllib.request.Request(f"http://{HOST}/api/1/{ep}",
                                 headers={"User-Agent": "wcinfo/" + VERSION})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        txt = r.read().decode("utf-8", "replace")
    return sanitize(json.loads(NAN_RE.sub(r"\1null", txt)))


# --------------------------------------------------------------------------- #
# Live state
# --------------------------------------------------------------------------- #
class Bucket:
    """Aggregates raw samples. 60 s while a car is attached, 300 s otherwise."""

    def __init__(self, ts):
        self.ts = ts
        self.sums = [0.0] * len(SERIES)
        self.cnt = [0] * len(SERIES)
        self.pmax = 0.0
        self.wh = 0.0
        self.st = 0

    def add(self, row, st, wh):
        for i, v in enumerate(row):
            if v is not None:
                self.sums[i] += v
                self.cnt[i] += 1
        self.pmax = max(self.pmax, row[0] or 0)
        self.wh += wh
        self.st = max(self.st, st)

    def row(self, end):
        avg = [round(s / c, 3) if c else None for s, c in zip(self.sums, self.cnt)]
        return [int(self.ts), int(end - self.ts)] + avg + [round(self.pmax, 1), round(self.wh, 3), self.st]


BUCKET_COLS = ["ts", "dur"] + SERIES + ["pmax", "wh", "st"]


class State:
    def __init__(self):
        self.vitals = None
        self.wifi = None
        self.lifetime = None
        self.version = None
        self.vts = 0.0
        self.ok = False
        self.error = None
        self.fail_streak = 0
        self.down_since = None
        self.power = 0.0
        self.phases = 0
        self.st = 0
        self.recent = deque(maxlen=2400)        # raw rows, about 1-2 h
        self.ram = deque(maxlen=24 * 60)        # closed buckets, at least 24 h
        self.pending = []                       # buckets not yet written
        self.events = deque(maxlen=300)
        self.pending_events = []
        self.session = None
        self.restored = None
        self.pending_sessions = []
        self.acc = None
        self.last_flush = None
        self.flush_due = time.time() + FLUSH_MIN * 60
        self.last_prune_day = None
        self.started = time.time()
        self.prev_e = None
        self.lt_written = None


S = State()


def event(ts, kind, detail=None):
    ev = {"ts": round(ts, 1), "kind": kind, "detail": detail}
    S.events.append(ev)
    S.pending_events.append(ev)


def calc_power(v):
    if not v.get("contactor_closed"):
        return 0.0, 0
    p, n = 0.0, 0
    for vk, ik in (("voltageA_v", "currentA_a"), ("voltageB_v", "currentB_a"), ("voltageC_v", "currentC_a")):
        V, I = num(v.get(vk)), num(v.get(ik))
        if V is not None and I is not None and V > 100 and I > 0.5:
            p += V * I
            n += 1
    if n == 0:
        gv, iv = num(v.get("grid_v")), num(v.get("vehicle_current_a"))
        if gv and iv:
            p, n = gv * iv, 1
    return round(p, 1), n


def on_vitals(v, now):
    for k in ("handle_temp_c", "pcba_temp_c", "mcu_temp_c"):
        if (num(v.get(k)) or 0) >= 255:  # firmware's "no reading" sentinel
            v[k] = None
    p, n = calc_power(v)
    conn = bool(v.get("vehicle_connected"))
    chg = bool(v.get("contactor_closed"))
    st = 2 if chg else 1 if conn else 0
    with LOCK:
        prev = S.vitals
        dt = now - S.vts if S.vts and now - S.vts <= 30 else 0
        if prev and S.ok:  # after an outage `prev` is stale: no edge events against it
            up0, up1 = num(prev.get("uptime_s")), num(v.get("uptime_s"))
            if up0 is not None and up1 is not None and up1 < up0 - 5:
                event(now, "reboot", {"uptime": up0})
            if prev.get("evse_state") != v.get("evse_state"):
                event(now, "state", {"from": prev.get("evse_state"), "to": v.get("evse_state")})
            if bool(prev.get("contactor_closed")) != chg:
                event(now, "charging_start" if chg else "charging_stop")
            a0 = set(map(str, prev.get("current_alerts") or []))
            a1 = set(map(str, v.get("current_alerts") or []))
            for a in sorted(a1 - a0):
                event(now, "alert_on", {"code": a})
            for a in sorted(a0 - a1):
                event(now, "alert_off", {"code": a})
        # Energy in this sample: the charger's own session meter when possible.
        e = num(v.get("session_energy_wh"))
        wh = 0.0
        if conn and e is not None and S.prev_e is not None and 0 <= e - S.prev_e < 2000:
            wh = e - S.prev_e
        elif chg:
            wh = p * dt / 3600
        S.prev_e = e if conn else None
        update_session(v, now, conn, chg, p, e)
        S.vitals, S.vts, S.power, S.st = v, now, p, st
        if n:
            S.phases = n
        rssi = num((S.wifi or {}).get("wifi_rssi"))
        row = [p] + [num(v.get(VKEYS[k])) for k in SERIES[1:-1]] + [rssi]
        S.recent.append([round(now, 1)] + row + [st])
        acc = S.acc
        if acc is None:
            acc = S.acc = Bucket(now)
        el = now - acc.ts
        if (el >= 300 or (el >= 60 and (acc.st > 0 or st > 0))
                or (acc.st == 0 and st > 0 and el >= 5)):
            close_bucket(now)
            acc = S.acc = Bucket(now)
        acc.add(row, st, wh)


def close_bucket(now):
    r = S.acc.row(now)
    S.ram.append(r)
    if LOG_ENABLED:
        S.pending.append(r)


def go_offline(now):
    """Charger stopped answering (usually switched off): seal everything at the
    last moment it was seen, so nothing keeps accumulating while it is off."""
    last = S.vts or now
    if S.acc is not None:
        if last > S.acc.ts:
            close_bucket(last)
        S.acc = None
    s = S.session
    if s is not None:
        s["end"] = int(last)
        s["upd"] = last
        S.pending_sessions.append(s)
        S.session = None
        event(last, "session_end", {"start": s["start"], "energy_wh": round(s["energy_wh"], 1), "reason": "charger_off"})
    r = S.restored  # open at the last app shutdown, never resumed
    if r is not None:
        r["end"] = int(r.get("upd") or r["start"])
        S.pending_sessions.append(r)
        S.restored = None
    S.st, S.power, S.prev_e = 0, 0.0, None


def update_session(v, now, conn, chg, p, e):
    s = S.session
    if conn and s is None:
        sess_s = num(v.get("session_s")) or 0
        start = int(now - sess_s) if sess_s and (S.vitals is None or not S.ok) else int(now)
        r = S.restored
        if r and S.vitals is None and abs(r["start"] - start) < 600:
            s = S.session = r
            log("resumed open session from", time.ctime(r["start"]))
        else:
            s = S.session = {"start": start, "end": None, "energy_wh": 0.0, "charge_s": 0.0,
                             "peak_w": 0.0, "max_th": None, "v_sum": 0.0, "v_n": 0, "phases": 0}
            event(now, "session_start", {"start": start})
        S.restored = None
        s["upd"] = now
        s["_last"] = now
        return
    if S.restored and S.vitals is None:
        # The session open at the last shutdown ended while we were down.
        r = S.restored
        r["end"] = r.get("upd") or r["start"]
        S.pending_sessions.append(r)
        S.restored = None
    if s is None:
        return
    dt = min(now - s.get("_last", now), 30)
    s["_last"] = now
    s["upd"] = now
    if conn:
        if e is not None:
            s["energy_wh"] = max(s["energy_wh"], e)
        if chg:
            s["charge_s"] += dt
            s["peak_w"] = max(s["peak_w"], p)
            gv = num(v.get("grid_v"))
            if gv:
                s["v_sum"] += gv
                s["v_n"] += 1
            th = num(v.get("handle_temp_c"))
            if th is not None:
                s["max_th"] = th if s["max_th"] is None else max(s["max_th"], th)
            s["phases"] = max(s["phases"], calc_power(v)[1])
    else:
        s["end"] = int(now)
        S.pending_sessions.append(s)
        S.session = None
        event(now, "session_end", {"start": s["start"], "energy_wh": round(s["energy_wh"], 1)})


def on_wifi(w, now):
    ssid = w.get("wifi_ssid")
    if isinstance(ssid, str):
        try:
            w["wifi_ssid_text"] = base64.b64decode(ssid).decode("utf-8")
        except Exception:
            w["wifi_ssid_text"] = ssid
    with LOCK:
        prev = S.wifi
        if prev:
            for k, on, off in (("wifi_connected", "wifi_up", "wifi_down"), ("internet", "internet_up", "internet_down")):
                if bool(prev.get(k)) != bool(w.get(k)):
                    event(now, on if w.get(k) else off)
        S.wifi = w


def on_lifetime(lt, now):
    with LOCK:
        S.lifetime = lt


def on_version(ver, now):
    with LOCK:
        S.version = ver


HANDLERS = {"vitals": on_vitals, "wifi_status": on_wifi, "lifetime": on_lifetime, "version": on_version}


def interval(ep):
    if ep == "vitals":
        return POLL_ACTIVE if S.st > 0 else POLL_IDLE
    return {"wifi_status": 30, "lifetime": 60, "version": 6 * 3600}[ep]


def poll_loop():
    due = {"version": 0.0, "vitals": 0.0, "wifi_status": 0.5, "lifetime": 1.0}
    while not STOP.is_set():
        ep = min(due, key=due.get)
        wait = due[ep] - time.time()
        if wait > 0:
            STOP.wait(min(wait, 1.0))
            maybe_flush()
            continue
        try:
            data = fetch(ep)
            if not isinstance(data, dict):
                raise ValueError("unexpected response")
            now = time.time()
            HANDLERS[ep](data, now)
            with LOCK:
                if not S.ok:
                    if S.down_since:
                        event(now, "recovered", {"down_s": round(now - S.down_since)})
                    log("charger reachable at", HOST)
                S.ok, S.error, S.fail_streak, S.down_since = True, None, 0, None
            due[ep] = time.time() + interval(ep)
        except Exception as ex:
            now = time.time()
            with LOCK:
                S.fail_streak += 1
                S.error = f"{type(ex).__name__}: {ex}"[:200]
                if S.fail_streak == 3:
                    S.ok = False
                    S.down_since = S.down_since or now
                    event(now, "unreachable", {"error": S.error, "last_seen": S.vts or None})
                    log("charger unreachable (switched off?):", S.error)
                    go_offline(now)
                # Keep knocking every <= 30 s so the page wakes up soon after power-on.
                backoff = min(30, interval(ep) * (2 ** min(S.fail_streak - 1, 5)))
            due[ep] = time.time() + (backoff if ep != "version" else 30)
        maybe_flush()


# --------------------------------------------------------------------------- #
# Storage: SQLite, written in one batch every FLUSH_MIN minutes.
# --------------------------------------------------------------------------- #
DB = None
SCHEMA = f"""
CREATE TABLE IF NOT EXISTS samples (ts INTEGER PRIMARY KEY, dur INTEGER,
  {", ".join(s + " REAL" for s in SERIES)}, pmax REAL, wh REAL, st INTEGER);
CREATE TABLE IF NOT EXISTS sessions (start INTEGER PRIMARY KEY, end INTEGER, upd INTEGER,
  energy_wh REAL, charge_s REAL, peak_w REAL, max_th REAL, avg_v REAL, phases INTEGER);
CREATE TABLE IF NOT EXISTS events (ts REAL, kind TEXT, detail TEXT);
CREATE INDEX IF NOT EXISTS events_ts ON events(ts);
CREATE TABLE IF NOT EXISTS lifetime_daily (day TEXT PRIMARY KEY, data TEXT);
"""


def db_open():
    global DB
    if not LOG_ENABLED:
        return
    os.makedirs(os.path.dirname(DB_PATH) or ".", exist_ok=True)
    DB = sqlite3.connect(DB_PATH, check_same_thread=False)
    DB.row_factory = sqlite3.Row
    DB.execute("PRAGMA journal_mode=TRUNCATE")
    DB.execute("PRAGMA synchronous=NORMAL")
    DB.execute("PRAGMA temp_store=MEMORY")
    DB.executescript(SCHEMA)
    r = DB.execute("SELECT * FROM sessions WHERE end IS NULL ORDER BY start DESC LIMIT 1").fetchone()
    if r:
        d = dict(r)
        d.update(v_sum=(d.get("avg_v") or 0) * 100, v_n=100 if d.get("avg_v") else 0)
        S.restored = d
    DB.commit()


def session_row(s):
    avg_v = round(s["v_sum"] / s["v_n"], 1) if s.get("v_n") else s.get("avg_v")
    return (s["start"], s.get("end"), int(s.get("upd") or time.time()), round(s["energy_wh"], 1),
            round(s["charge_s"]), round(s["peak_w"], 1), s.get("max_th"), avg_v, s.get("phases") or 0)


def maybe_flush(force=False):
    if not LOG_ENABLED or DB is None:
        return
    now = time.time()
    if not force and now < S.flush_due:
        return
    with LOCK:
        if force and S.acc is not None and now - S.acc.ts > 5:
            close_bucket(now)
            S.acc = Bucket(now)
        rows, S.pending = S.pending, []
        evs, S.pending_events = S.pending_events, []
        sess, S.pending_sessions = S.pending_sessions, []
        open_s = dict(S.session) if S.session else None
        lt = dict(S.lifetime) if S.lifetime else None
    S.flush_due = now + FLUSH_MIN * 60
    day = datetime.now().strftime("%Y-%m-%d")
    # Lifetime counters only when they changed (uptime ticks on its own).
    lt_key = (day, json.dumps({k: v for k, v in lt.items() if k != "uptime_s"}, sort_keys=True)) if lt else None
    if lt_key == S.lt_written:
        lt = None
    if not (rows or evs or sess or open_s or lt or S.last_prune_day != day):
        return  # nothing new (e.g. the charger is switched off): do not touch the disk
    S.last_flush = now
    try:
        with DBLOCK:
            ph = ",".join("?" * len(BUCKET_COLS))
            DB.executemany(f"INSERT OR REPLACE INTO samples ({','.join(BUCKET_COLS)}) VALUES ({ph})", rows)
            DB.executemany("INSERT INTO events VALUES (?,?,?)",
                           [(e["ts"], e["kind"], json.dumps(e["detail"]) if e["detail"] else None) for e in evs])
            sq = "INSERT OR REPLACE INTO sessions VALUES (?,?,?,?,?,?,?,?,?)"
            DB.executemany(sq, [session_row(s) for s in sess])
            if open_s:
                DB.execute(sq, session_row(open_s))
            if lt:
                DB.execute("INSERT OR REPLACE INTO lifetime_daily VALUES (?,?)", (day, json.dumps(lt)))
                S.lt_written = lt_key
            if S.last_prune_day != day:
                cut = now - RETAIN_DAYS * 86400
                DB.execute("DELETE FROM samples WHERE ts < ?", (cut,))
                DB.execute("DELETE FROM events WHERE ts < ?", (cut,))
                S.last_prune_day = day
            DB.commit()
    except Exception as ex:
        log("flush failed:", ex)
        with LOCK:  # keep the data for the next attempt
            S.pending = rows + S.pending
            S.pending_events = evs + S.pending_events
            S.pending_sessions = sess + S.pending_sessions


def db_query(sql, args=()):
    if DB is None:
        return []
    with DBLOCK:
        return [tuple(r) for r in DB.execute(sql, args).fetchall()]


# --------------------------------------------------------------------------- #
# Queries combining RAM and disk
# --------------------------------------------------------------------------- #
def buckets(since, until):
    with LOCK:
        ram = [r for r in S.ram if since <= r[0] < until]
        cut = S.ram[0][0] if S.ram else until
        if S.acc is not None and S.acc.ts < until:
            ram.append(S.acc.row(time.time()))
    disk = db_query(f"SELECT {','.join(BUCKET_COLS)} FROM samples WHERE ts >= ? AND ts < ? ORDER BY ts",
                    (since, min(cut, until)))
    return [list(r) for r in disk] + ram


def history(since, until, points=600):
    with LOCK:
        raw = [r for r in S.recent if since <= r[0] < until]
    first_raw = raw[0][0] if raw else until
    # Raw samples when they cover most of the range (short ranges), buckets elsewhere.
    rows = []
    if since < first_raw - 30:
        for b in buckets(since, first_raw if raw else until):
            if b[0] < first_raw:
                rows.append([b[0]] + b[2:2 + len(SERIES)] + [b[-1]])
    rows += raw
    width = (until - since) / points
    if len(rows) > points and width > 0:
        out, cur, key = [], None, None
        for r in rows:
            k = int((r[0] - since) // width)
            if k != key:
                if cur:
                    out.append(finish(cur))
                cur, key = [r[0], [0.0] * len(SERIES), [0] * len(SERIES), 0], k
            for i, v in enumerate(r[1:1 + len(SERIES)]):
                if v is not None:
                    cur[1][i] += v
                    cur[2][i] += 1
            cur[3] = max(cur[3], r[-1] or 0)
        if cur:
            out.append(finish(cur))
        rows = out
    return {"cols": ["ts"] + SERIES + ["st"], "rows": rows}


def finish(cur):
    return [cur[0]] + [round(s / c, 2) if c else None for s, c in zip(cur[1], cur[2])] + [cur[3]]


def daily(days):
    now = time.time()
    start = datetime.now().replace(hour=0, minute=0, second=0, microsecond=0).timestamp() - (days - 1) * 86400
    out = {}
    for b in buckets(start, now + 1):
        d = datetime.fromtimestamp(b[0]).strftime("%Y-%m-%d")
        out[d] = out.get(d, 0.0) + (b[-2] or 0)
    res = []
    for i in range(days):
        d = datetime.fromtimestamp(start + i * 86400 + 3600).strftime("%Y-%m-%d")
        res.append({"day": d, "wh": round(out.get(d, 0.0), 1)})
    for s in sessions(1000, since=start):
        d = datetime.fromtimestamp(s["start"]).strftime("%Y-%m-%d")
        for r in res:
            if r["day"] == d:
                r["sessions"] = r.get("sessions", 0) + 1
    return res


SESSION_KEYS = ["start", "end", "upd", "energy_wh", "charge_s", "peak_w", "max_th", "avg_v", "phases"]


def sessions(limit=100, since=0):
    found = {}
    for r in db_query("SELECT * FROM sessions WHERE start >= ? ORDER BY start DESC LIMIT ?", (since, limit)):
        found[r[0]] = dict(zip(SESSION_KEYS, r))
    with LOCK:
        mem = list(S.pending_sessions) + ([S.session] if S.session else [])
    for s in mem:
        if s["start"] >= since:
            found[s["start"]] = dict(zip(SESSION_KEYS, session_row(s)))
    out = sorted(found.values(), key=lambda s: -s["start"])[:limit]
    for s in out:
        s["open"] = s["end"] is None and S.session is not None and S.session["start"] == s["start"]
    return out


def events(limit=200):
    with LOCK:
        mem = list(S.pending_events)
    rows = [{"ts": r[0], "kind": r[1], "detail": json.loads(r[2]) if r[2] else None}
            for r in db_query("SELECT ts, kind, detail FROM events ORDER BY ts DESC LIMIT ?", (limit,))]
    if not LOG_ENABLED:
        with LOCK:
            mem = list(S.events)
    return sorted(mem + rows, key=lambda e: -e["ts"])[:limit]


_today_cache = [0, None]


def energy_summary():
    now = time.time()
    if now - _today_cache[0] < 20 and _today_cache[1]:
        return _today_cache[1]
    d = daily(31)
    today = d[-1]["wh"] if d else 0
    month = datetime.now().strftime("%Y-%m")
    m = sum(x["wh"] for x in d if x["day"].startswith(month))
    res = {"today_wh": round(today, 1), "month_wh": round(m, 1)}
    _today_cache[:] = [now, res]
    return res


def live():
    with LOCK:
        s = None
        if S.session:
            s = dict(zip(SESSION_KEYS, session_row(S.session)))
        db_size = 0
        if LOG_ENABLED:
            for suf in ("", "-journal"):
                try:
                    db_size += os.path.getsize(DB_PATH + suf)
                except OSError:
                    pass
        max_kw = MAX_KW or (11.0 if S.phases >= 2 or S.phases == 0 else 7.4)
        out = {
            "ts": time.time(), "vts": S.vts, "ok": S.ok, "error": S.error, "host": HOST,
            "down_since": S.down_since,
            "demo": DEMO, "vitals": S.vitals, "wifi": S.wifi, "lifetime": S.lifetime,
            "version": S.version, "power_w": S.power, "phases": S.phases, "st": S.st,
            "max_kw": max_kw, "session": s,
            "app": {"version": VERSION, "started": S.started, "log": LOG_ENABLED,
                    "flush_min": FLUSH_MIN, "retain_days": RETAIN_DAYS, "last_flush": S.last_flush,
                    "pending": len(S.pending), "db_size": db_size, "db_path": DB_PATH if LOG_ENABLED else None,
                    "poll_active": POLL_ACTIVE, "poll_idle": POLL_IDLE},
        }
    out.update(energy_summary())
    return out


# --------------------------------------------------------------------------- #
# HTTP
# --------------------------------------------------------------------------- #
MIME = {".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png",
        ".json": "application/json", ".woff2": "font/woff2", ".woff": "font/woff",
        ".ttf": "font/ttf", ".ico": "image/x-icon", ".webmanifest": "application/manifest+json"}
_static_cache = {}


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    server_version = "wcinfo/" + VERSION

    def log_message(self, *a):
        pass  # no access log: keeps the SD card and journal quiet

    def send(self, code, body, ctype="application/json", headers=None):
        if isinstance(body, str):
            body = body.encode()
        gz = (len(body) > 1024 and "gzip" in (self.headers.get("Accept-Encoding") or "")
              and not ctype.startswith(("image/png", "font/")))
        if gz:
            body = gzip.compress(body, 5)
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        if gz:
            self.send_header("Content-Encoding", "gzip")
        for k, v in (headers or {}).items():
            self.send_header(k, v)
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def json(self, obj):
        self.send(200, json.dumps(sanitize(obj), separators=(",", ":")),
                  headers={"Cache-Control": "no-store"})

    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        try:
            self.route()
        except (BrokenPipeError, ConnectionResetError):
            pass
        except Exception as ex:
            log("request error", self.path, ex)
            try:
                self.send(500, json.dumps({"error": str(ex)}))
            except Exception:
                pass

    def route(self):
        u = urlparse(self.path)
        q = {k: v[0] for k, v in parse_qs(u.query).items()}
        path = u.path
        now = time.time()
        if path == "/api/live":
            return self.json(live())
        if path == "/api/history":
            if "from" in q:
                since = float(q["from"])
                until = float(q.get("to") or now) + 1
            else:
                h = min(max(float(q.get("h", 24)), 0.05), 24 * 400)
                since, until = now - h * 3600, now + 1
            return self.json(history(since, until, int(min(max(int(q.get("points", 600)), 50), 2000))))
        if path == "/api/sessions":
            return self.json(sessions(int(min(int(q.get("limit", 100)), 2000))))
        if path == "/api/daily":
            return self.json(daily(int(min(max(int(q.get("days", 30)), 1), 400))))
        if path == "/api/events":
            return self.json(events(int(min(int(q.get("limit", 200)), 2000))))
        if path == "/api/sessions.csv":
            lines = ["start;end;duration_min;charging_min;energy_kwh;peak_kw;max_handle_c;avg_grid_v;phases"]
            for s in sessions(100000):
                end = s["end"] or s["upd"]
                f = lambda t: datetime.fromtimestamp(t).strftime("%Y-%m-%d %H:%M:%S") if t else ""
                lines.append(";".join(str(x) for x in (
                    f(s["start"]), f(s["end"]), round((end - s["start"]) / 60, 1),
                    round((s["charge_s"] or 0) / 60, 1), round((s["energy_wh"] or 0) / 1000, 3),
                    round((s["peak_w"] or 0) / 1000, 2), s["max_th"] if s["max_th"] is not None else "",
                    s["avg_v"] if s["avg_v"] is not None else "", s["phases"])))
            return self.send(200, "﻿" + "\r\n".join(lines) + "\r\n", "text/csv; charset=utf-8",
                             {"Content-Disposition": 'attachment; filename="wallconnector-sessions.csv"'})
        if path == "/healthz":
            return self.send(200, "ok\n", "text/plain")
        if path.startswith("/mdi/"):
            return self.mdi(path[5:])
        return self.static(path)

    def mdi(self, rel):
        """Material Design Icons: served from static/mdi if vendored, else the CDN."""
        rel = rel.replace("..", "")
        local = os.path.join(STATIC, "mdi", rel)
        if os.path.isfile(local):
            return self.file(local, "public, max-age=2592000")
        self.send(302, b"", "text/plain", {"Location": f"{MDI_CDN}/{rel}", "Cache-Control": "max-age=86400"})

    def static(self, path):
        if path in ("", "/"):
            path = "/index.html"
        full = os.path.realpath(os.path.join(STATIC, path.lstrip("/")))
        if not full.startswith(os.path.realpath(STATIC)) or not os.path.isfile(full):
            return self.send(404, b"not found", "text/plain")
        self.file(full, "no-cache")

    def file(self, full, cache):
        st = os.stat(full)
        etag = f'"{int(st.st_mtime)}-{st.st_size}"'
        if self.headers.get("If-None-Match") == etag:
            self.send_response(304)
            self.send_header("ETag", etag)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        c = _static_cache.get(full)
        if not c or c[0] != etag:
            with open(full, "rb") as fh:
                c = _static_cache[full] = (etag, fh.read())
        ext = os.path.splitext(full)[1].lower()
        self.send(200, c[1], MIME.get(ext, "application/octet-stream"), {"ETag": etag, "Cache-Control": cache})


class Server(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def main():
    if not HOST:
        sys.exit("WC_HOST is not set (charger IP/hostname, or 'demo').")
    db_open()
    with LOCK:
        event(time.time(), "app_start", {"version": VERSION})
    srv = Server((BIND, PORT), Handler)

    def stop(*_):
        STOP.set()
        threading.Thread(target=srv.shutdown, daemon=True).start()

    signal.signal(signal.SIGTERM, stop)
    signal.signal(signal.SIGINT, stop)
    t = threading.Thread(target=poll_loop, daemon=True)
    t.start()
    log(f"WC Info {VERSION}: charger {HOST}, http://{BIND}:{PORT}, "
        f"log {'on, flush every %d min -> %s' % (FLUSH_MIN, DB_PATH) if LOG_ENABLED else 'off (RAM only)'}")
    srv.serve_forever(poll_interval=1)
    t.join(timeout=10)
    maybe_flush(force=True)
    log("stopped, data flushed")


if __name__ == "__main__":
    main()
