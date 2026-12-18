#!/usr/bin/env python3
"""
AeroMET Weather Telegram Bot
Connects to same data sources as ATC Aviation Weather PWA.
Run: python3 bot.py
Env: TELEGRAM_BOT_TOKEN
"""
from __future__ import annotations
import json
import os
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path

SITE = "https://atc-aviation-weather-pwa.github.io/ATC-Aviation-Weather-PWA/"
BOT_USERNAME = "AeroMETWeatherBot"

# load .env
env_path = Path(__file__).with_name(".env")
if env_path.exists():
    for line in env_path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        os.environ.setdefault(k.strip(), v.strip())

TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
if not TOKEN:
    raise SystemExit("Set TELEGRAM_BOT_TOKEN in .env")

API = f"https://api.telegram.org/bot{TOKEN}"

AIRPORTS = {
    "OIIE": ("امام خمینی", 35.4161, 51.1522, 3305),
    "OIII": ("مهرآباد", 35.6892, 51.3134, 3962),
    "OIMM": ("مشهد", 36.2352, 59.6410, 3263),
    "OISS": ("شیراز", 29.5392, 52.5898, 4920),
    "OIFM": ("اصفهان", 32.7508, 51.8613, 5059),
    "OITT": ("تبریز", 38.1339, 46.2350, 4459),
    "OIKB": ("بندرعباس", 27.2183, 56.3778, 22),
    "OIBK": ("کیش", 26.5262, 53.9802, 101),
    "OIAA": ("اهواز", 31.3374, 48.7620, 66),
    "OIAW": ("اهواز", 31.3374, 48.7620, 66),
    "OMDB": ("دبی", 25.2528, 55.3644, 62),
    "OTHH": ("حمد", 25.2731, 51.6081, 13),
    "LTFM": ("استانبول", 41.2753, 28.7519, 325),
    "EGLL": ("هیثرو", 51.47, -0.4543, 83),
}


def http_get(url: str, timeout: int = 25) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": "AeroMETWeatherBot/1.0"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def http_json(url: str):
    return json.loads(http_get(url).decode("utf-8", errors="replace"))


def tg(method: str, **params):
    data = urllib.parse.urlencode({k: v for k, v in params.items() if v is not None}).encode()
    req = urllib.request.Request(f"{API}/{method}", data=data, method="POST")
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode())


def send(chat_id, text, reply_markup=None, parse_mode="HTML"):
    params = {
        "chat_id": chat_id,
        "text": text[:4000],
        "parse_mode": parse_mode,
        "disable_web_page_preview": True,
    }
    if reply_markup:
        params["reply_markup"] = json.dumps(reply_markup, ensure_ascii=False)
    try:
        return tg("sendMessage", **params)
    except Exception as e:
        # fallback without parse_mode
        params.pop("parse_mode", None)
        try:
            return tg("sendMessage", **params)
        except Exception as e2:
            print("send error", e2)
            return None


def main_keyboard():
    return {
        "keyboard": [
            [{"text": "METAR OIIE"}, {"text": "METAR OIII"}],
            [{"text": "METAR OIMM"}, {"text": "METAR OISS"}],
            [{"text": "BOARD"}, {"text": "سایت وب"}],
            [{"text": "راهنما"}],
        ],
        "resize_keyboard": True,
    }


def flight_rule(raw: str, flt_cat: str | None = None) -> str:
    if flt_cat:
        return str(flt_cat).upper()
    if not raw:
        return "—"
    if "CAVOK" in raw:
        return "VFR"
    vis_m = re.search(r"\b(\d{4})\b", raw)
    vis = int(vis_m.group(1)) if vis_m else 9999
    ceils = [int(x) for x in re.findall(r"\b(?:BKN|OVC)(\d{3})\b", raw)]
    ceiling = min(ceils) if ceils else 999
    if vis >= 5000 and ceiling >= 30:
        return "VFR"
    if vis >= 3000 and ceiling >= 10:
        return "MVFR"
    if vis >= 1000 and ceiling >= 5:
        return "IFR"
    return "LIFR"


def go_no_go(raw: str, rule: str, wspd=None, wgst=None) -> str:
    reasons = []
    if rule in ("LIFR", "IFR"):
        reasons.append(rule)
    if wspd and wspd >= 35:
        reasons.append("باد شدید")
    if wgst and wgst >= 45:
        reasons.append("گاست")
    if re.search(r"\b(TS|SQ|FC|GR)\b", raw or ""):
        reasons.append("رعد/توفان")
    if len(reasons) >= 2 or rule == "LIFR" or re.search(r"\b(TS|FC)\b", raw or ""):
        return "NO-GO"
    if reasons or rule in ("IFR", "MVFR"):
        return "CAUTION"
    return "GO"


def fetch_metar(icao: str):
    icao = icao.upper().strip()
    url = f"https://aviationweather.gov/api/data/metar?ids={urllib.parse.quote(icao)}&format=json"
    try:
        data = http_json(url)
        if isinstance(data, list) and data:
            return data[0]
    except Exception as e:
        print("metar fail", icao, e)
    return None


def fetch_taf(icao: str):
    icao = icao.upper().strip()
    url = f"https://aviationweather.gov/api/data/taf?ids={urllib.parse.quote(icao)}&format=json"
    try:
        data = http_json(url)
        if isinstance(data, list) and data:
            return data[0]
    except Exception as e:
        print("taf fail", icao, e)
    return None


def density_alt(elev_ft, temp_c, qnh):
    if temp_c is None or elev_ft is None:
        return None
    press_alt = elev_ft + (1013.25 - (qnh or 1013.25)) * 30
    isa = 15 - (elev_ft / 1000) * 2
    return round(press_alt + 120 * (temp_c - isa))


def format_metar_msg(icao: str) -> str:
    m = fetch_metar(icao)
    name = AIRPORTS.get(icao, (icao, 0, 0, 0))[0]
    elev = AIRPORTS.get(icao, (icao, 0, 0, 0))[3]
    if not m:
        return f"❌ METAR برای <b>{icao}</b> دریافت نشد.\nسایت: {SITE}?icao={icao}"
    raw = m.get("rawOb") or m.get("raw_text") or m.get("raw") or "—"
    rule = flight_rule(raw, m.get("fltCat"))
    g = go_no_go(raw, rule, m.get("wspd"), m.get("wgst"))
    da = density_alt(elev, m.get("temp"), m.get("altim"))
    lines = [
        f"✈️ <b>{icao}</b> — {name}",
        f"Rule: <b>{rule}</b> · Ops: <b>{g}</b>",
        f"<code>{raw}</code>",
        f"Wind: {m.get('wdir','—')}°/{m.get('wspd','—')}KT"
        + (f" G{m.get('wgst')}" if m.get("wgst") else ""),
        f"Temp/Dew: {m.get('temp','—')}° / {m.get('dewp','—')}°",
        f"QNH: {m.get('altim','—')} · Vis: {m.get('visib','—')}",
        f"Time: {m.get('reportTime') or m.get('obsTime') or '—'}",
    ]
    if da is not None:
        lines.append(f"Density Alt: {da} FT")
    lines.append(f"🌐 <a href=\"{SITE}?icao={icao}\">باز کردن در سایت</a>")
    return "\n".join(lines)


def format_taf_msg(icao: str) -> str:
    t = fetch_taf(icao)
    if not t:
        return f"❌ TAF برای <b>{icao}</b> دریافت نشد."
    raw = t.get("rawTAF") or t.get("raw_text") or t.get("raw") or "—"
    return (
        f"📋 <b>TAF {icao}</b>\n"
        f"<code>{raw}</code>\n"
        f"Valid: {t.get('validTimeFrom','—')} → {t.get('validTimeTo','—')}\n"
        f"🌐 <a href=\"{SITE}?icao={icao}\">سایت</a>"
    )


def format_board() -> str:
    icaos = ["OIIE", "OIII", "OIMM", "OISS", "OIFM", "OITT", "OIKB", "OIBK", "OIAA"]
    lines = ["🖥 <b>ATC BOARD</b> (لحظه‌ای)\n"]
    for icao in icaos:
        m = fetch_metar(icao)
        if not m:
            lines.append(f"{icao}: —")
            continue
        raw = m.get("rawOb") or ""
        rule = flight_rule(raw, m.get("fltCat"))
        g = go_no_go(raw, rule, m.get("wspd"), m.get("wgst"))
        wind = f"{m.get('wdir','—')}/{m.get('wspd','—')}"
        lines.append(f"<b>{icao}</b> {rule} {g} W{wind}")
    lines.append(f"\n🌐 {SITE}")
    return "\n".join(lines)


def help_text() -> str:
    return (
        "🌤 <b>AeroMET Weather Bot</b>\n"
        "ربات هواشناسی مراقبت پرواز\n\n"
        "<b>دستورات:</b>\n"
        "/start — شروع\n"
        "/metar ICAO — مثلاً /metar OIIE\n"
        "/taf ICAO — پیش‌بینی\n"
        "/board — تابلوی فرودگاه‌های اصلی\n"
        "/site — لینک وب‌اپ\n"
        "/help — راهنما\n\n"
        "یا فقط کد ۴ حرفی بفرستید: <code>OIMM</code>\n\n"
        f"سایت کامل (FPL، نقشه، SimBrief، Dark…):\n{SITE}"
    )


def handle_text(chat_id: int, text: str):
    text = (text or "").strip()
    low = text.lower()

    if low in ("/start", "start", "شروع"):
        send(
            chat_id,
            "سلام ✈️\nبه <b>AeroMET Weather</b> خوش آمدید.\n"
            "METAR/TAF/Board و لینک مستقیم به وب‌اپ.\n\n" + help_text(),
            reply_markup=main_keyboard(),
        )
        return

    if low in ("/help", "help", "راهنما"):
        send(chat_id, help_text(), reply_markup=main_keyboard())
        return

    if low in ("/site", "سایت", "سایت وب", "web"):
        send(chat_id, f"🌐 وب‌اپ کامل:\n{SITE}\n\nربات: @{BOT_USERNAME}")
        return

    if low in ("/board", "board", "بورد"):
        send(chat_id, "در حال دریافت Board…")
        send(chat_id, format_board(), reply_markup=main_keyboard())
        return

    m = re.match(r"^/metar(?:@\w+)?\s+([A-Za-z0-9]{4})$", text, re.I)
    if m:
        send(chat_id, format_metar_msg(m.group(1).upper()))
        return

    m = re.match(r"^/taf(?:@\w+)?\s+([A-Za-z0-9]{4})$", text, re.I)
    if m:
        send(chat_id, format_taf_msg(m.group(1).upper()))
        return

    m = re.match(r"^metar\s+([A-Za-z0-9]{4})$", text, re.I)
    if m:
        send(chat_id, format_metar_msg(m.group(1).upper()))
        return

    # bare ICAO
    if re.fullmatch(r"[A-Za-z]{4}", text):
        icao = text.upper()
        send(chat_id, format_metar_msg(icao))
        taf = format_taf_msg(icao)
        if not taf.startswith("❌"):
            send(chat_id, taf)
        return

    send(chat_id, "دستور نامشخص.\n" + help_text(), reply_markup=main_keyboard())


def main():
    me = tg("getMe")
    print("Bot:", me.get("result", {}).get("username"), "id=", me.get("result", {}).get("id"))
    # drop pending
    offset = None
    print("Polling…")
    while True:
        try:
            params = {"timeout": 30}
            if offset is not None:
                params["offset"] = offset
            q = urllib.parse.urlencode(params)
            data = http_json(f"{API}/getUpdates?{q}")
            for upd in data.get("result", []):
                offset = upd["update_id"] + 1
                msg = upd.get("message") or upd.get("edited_message")
                if not msg:
                    continue
                chat_id = msg["chat"]["id"]
                text = msg.get("text") or ""
                print("msg", chat_id, text[:80])
                try:
                    handle_text(chat_id, text)
                except Exception as e:
                    print("handler", e)
                    send(chat_id, f"خطا در پردازش: {e}")
        except Exception as e:
            print("loop", e)
            time.sleep(3)


if __name__ == "__main__":
    main()
