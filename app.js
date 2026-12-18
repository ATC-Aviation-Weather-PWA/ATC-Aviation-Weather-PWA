/* ATC Aviation Weather PWA — independent client-side app
   Data: AviationWeather.gov (METAR/TAF) + Open-Meteo (winds/cloud)
   For informational use only. */

const AIRPORTS = {
  OIIE: { icao: "OIIE", iata: "IKA", nameFa: "فرودگاه بین‌المللی امام خمینی", nameEn: "Tehran Imam Khomeini Intl", city: "تهران، ایران", fir: "OIIX", elev: 3305, lat: 35.4161, lon: 51.1522, type: "domestic" },
  OIII: { icao: "OIII", iata: "THR", nameFa: "فرودگاه بین‌المللی مهرآباد", nameEn: "Tehran Mehrabad Intl", city: "تهران، ایران", fir: "OIIX", elev: 3962, lat: 35.6892, lon: 51.3134, type: "domestic" },
  OIMM: { icao: "OIMM", iata: "MHD", nameFa: "فرودگاه بین‌المللی شهید هاشمی‌نژاد مشهد", nameEn: "Mashhad Shahid Hasheminejad Intl", city: "مشهد، ایران", fir: "OIIX", elev: 3263, lat: 36.2352, lon: 59.6410, type: "domestic" },
  OISS: { icao: "OISS", iata: "SYZ", nameFa: "فرودگاه بین‌المللی شهید دستغیب شیراز", nameEn: "Shiraz Shahid Dastgheib Intl", city: "شیراز، ایران", fir: "OIIX", elev: 4920, lat: 29.5392, lon: 52.5898, type: "domestic" },
  OIFM: { icao: "OIFM", iata: "IFN", nameFa: "فرودگاه بین‌المللی شهید بهشتی اصفهان", nameEn: "Isfahan Shahid Beheshti Intl", city: "اصفهان، ایران", fir: "OIIX", elev: 5059, lat: 32.7508, lon: 51.8613, type: "domestic" },
  OITT: { icao: "OITT", iata: "TBZ", nameFa: "فرودگاه بین‌المللی شهید مدنی تبریز", nameEn: "Tabriz Shahid Madani Intl", city: "تبریز، ایران", fir: "OIIX", elev: 4459, lat: 38.1339, lon: 46.2350, type: "domestic" },
  OIKB: { icao: "OIKB", iata: "BND", nameFa: "فرودگاه بین‌المللی بندرعباس", nameEn: "Bandar Abbas Intl", city: "بندرعباس، ایران", fir: "OIIX", elev: 22, lat: 27.2183, lon: 56.3778, type: "domestic" },
  OIBK: { icao: "OIBK", iata: "KIH", nameFa: "فرودگاه بین‌المللی کیش", nameEn: "Kish Intl", city: "کیش، ایران", fir: "OIIX", elev: 101, lat: 26.5262, lon: 53.9802, type: "domestic" },
  OIIP: { icao: "OIIP", iata: "PYK", nameFa: "فرودگاه پیام کرج", nameEn: "Payam Karaj", city: "کرج، ایران", fir: "OIIX", elev: 4170, lat: 35.7761, lon: 50.8267, type: "domestic" },
  OIAA: { icao: "OIAA", iata: "AWZ", nameFa: "فرودگاه بین‌المللی اهواز", nameEn: "Ahvaz Intl", city: "اهواز، ایران", fir: "OIIX", elev: 66, lat: 31.3374, lon: 48.7620, type: "domestic" },
  OIAW: { icao: "OIAW", iata: "AWZ", nameFa: "فرودگاه اهواز (OIAW)", nameEn: "Ahwaz", city: "اهواز، ایران", fir: "OIIX", elev: 66, lat: 31.3374, lon: 48.7620, type: "domestic" },
  OMDB: { icao: "OMDB", iata: "DXB", nameFa: "فرودگاه بین‌المللی دبی", nameEn: "Dubai Intl", city: "دبی، امارات", fir: "OMAE", elev: 62, lat: 25.2528, lon: 55.3644, type: "foreign" },
  OTHH: { icao: "OTHH", iata: "DOH", nameFa: "فرودگاه بین‌المللی حمد دوحه", nameEn: "Hamad Intl", city: "دوحه، قطر", fir: "OTBB", elev: 13, lat: 25.2731, lon: 51.6081, type: "foreign" },
  LTFM: { icao: "LTFM", iata: "IST", nameFa: "فرودگاه استانبول", nameEn: "Istanbul Airport", city: "استانبول، ترکیه", fir: "LTBB", elev: 325, lat: 41.2753, lon: 28.7519, type: "foreign" },
  EGLL: { icao: "EGLL", iata: "LHR", nameFa: "فرودگاه هیثرو لندن", nameEn: "London Heathrow", city: "لندن، بریتانیا", fir: "EGTT", elev: 83, lat: 51.4700, lon: -0.4543, type: "foreign" },
  EDDF: { icao: "EDDF", iata: "FRA", nameFa: "فرودگاه فرانکفورت", nameEn: "Frankfurt Main", city: "فرانکفورت، آلمان", fir: "EDGG", elev: 364, lat: 50.0379, lon: 8.5622, type: "foreign" },
  KJFK: { icao: "KJFK", iata: "JFK", nameFa: "فرودگاه جان اف کندی", nameEn: "John F Kennedy Intl", city: "نیویورک، آمریکا", fir: "KZNY", elev: 13, lat: 40.6398, lon: -73.7789, type: "foreign" },
  RJTT: { icao: "RJTT", iata: "HND", nameFa: "فرودگاه هانه‌دا توکیو", nameEn: "Tokyo Haneda", city: "توکیو، ژاپن", fir: "RJJJ", elev: 21, lat: 35.5523, lon: 139.7798, type: "foreign" },
  OEJN: { icao: "OEJN", iata: "JED", nameFa: "فرودگاه ملک عبدالعزیز جده", nameEn: "King Abdulaziz Intl", city: "جده، عربستان", fir: "OEJD", elev: 48, lat: 21.6796, lon: 39.1565, type: "foreign" },
  OERK: { icao: "OERK", iata: "RUH", nameFa: "فرودگاه ملک خالد ریاض", nameEn: "King Khalid Intl", city: "ریاض، عربستان", fir: "OEJD", elev: 2049, lat: 24.9576, lon: 46.6988, type: "foreign" },
  LLBG: { icao: "LLBG", iata: "TLV", nameFa: "فرودگاه بن گوریون", nameEn: "Ben Gurion", city: "تل‌آویو", fir: "LLLL", elev: 135, lat: 32.0114, lon: 34.8867, type: "foreign" },
};

const QUICK = ["OIIE", "OIII", "OIMM", "OISS", "OIFM", "OITT", "OIKB", "OIBK", "OMDB", "OTHH", "LTFM", "EGLL", "EDDF", "KJFK"];
const BOARD_ICAOS = ["OIIE", "OIII", "OIMM", "OISS", "OIFM", "OITT", "OIKB", "OIBK"];
const FL_LEVELS = [50, 90, 100, 140, 180, 240, 280, 300, 340, 370, 390, 450];

const PRESSURE_LEVELS = {
  50: 1000, 90: 925, 100: 900, 140: 850, 180: 800,
  240: 400, 280: 300, 300: 300, 340: 250, 370: 200, 390: 200, 450: 150
};

let state = {
  icao: "OIIE",
  filter: "domestic",
  metar: null,
  taf: null,
  winds: null,
  cloud: null,
  online: navigator.onLine,
};

// ---------- Utils ----------
function $(sel) { return document.querySelector(sel); }
function $all(sel) { return [...document.querySelectorAll(sel)]; }

function utcNow() {
  const d = new Date();
  return d.toISOString().replace("T", " ").slice(0, 19) + " UTC";
}

function formatUtcShort(iso) {
  if (!iso) return "—";
  try {
    const d = new Date(iso);
    return d.toISOString().slice(11, 16) + "Z";
  } catch { return iso; }
}

function flightRuleFromMetar(raw) {
  if (!raw) return { code: "—", cls: "" };
  const visMatch = raw.match(/\b(\d{4})\b/);
  const vis = visMatch ? parseInt(visMatch[1], 10) : 9999;
  const hasCavok = /CAVOK/.test(raw);
  const ceilingMatch = raw.match(/\b(BKN|OVC)(\d{3})\b/g);
  let ceiling = 999;
  if (ceilingMatch) {
    ceiling = Math.min(...ceilingMatch.map(m => parseInt(m.slice(3), 10)));
  }
  if (hasCavok || (vis >= 5000 && ceiling >= 30)) return { code: "VFR", cls: "vfr" };
  if (vis >= 3000 && ceiling >= 10) return { code: "MVFR", cls: "mvfr" };
  if (vis >= 1000 && ceiling >= 5) return { code: "IFR", cls: "ifr" };
  return { code: "LIFR", cls: "lifr" };
}

function windIntensity(kt) {
  if (kt < 10) return "LIGHT";
  if (kt < 25) return "MODERATE";
  if (kt < 40) return "STRONG";
  return "SEVERE";
}

function flToFt(fl) { return fl * 100; }

// Simple Persian METAR decode (basic)
function decodeMetarFa(raw, ap) {
  if (!raw) return "گزارش METAR در دسترس نیست.";
  const lines = [];
  lines.push(`فرودگاه: ${ap.nameFa} (${ap.icao})`);
  lines.push(`گزارش خام: ${raw}`);
  lines.push("");

  const timeM = raw.match(/\b(\d{2})(\d{2})(\d{2})Z\b/);
  if (timeM) lines.push(`زمان مشاهده: روز ${timeM[1]} ساعت ${timeM[2]}:${timeM[3]} UTC`);

  const windM = raw.match(/\b(\d{3}|VRB)(\d{2,3})(G(\d{2,3}))?KT\b/);
  if (windM) {
    const dir = windM[1] === "VRB" ? "متغیر" : `${windM[1]} درجه`;
    let w = `باد: از سمت ${dir} با سرعت ${windM[2]} نات`;
    if (windM[4]) w += ` (با وزش تا ${windM[4]} نات)`;
    lines.push(w);
  }

  if (/CAVOK/.test(raw)) {
    lines.push("وضعیت: CAVOK — دید عالی، بدون ابر مهم زیر ۵۰۰۰ پا، بدون پدیده جوی");
  } else {
    const visM = raw.match(/\b(\d{4})\b/);
    if (visM) {
      const v = parseInt(visM[1], 10);
      lines.push(`دید افقی: ${v >= 9999 ? "۱۰ کیلومتر یا بیشتر" : v + " متر"}`);
    }
  }

  const clouds = raw.match(/\b(FEW|SCT|BKN|OVC|NSC|NCD|VV)(\d{3})?(CB|TCU)?\b/g);
  if (clouds) {
    const map = { FEW: "کم‌ابر", SCT: "پراکنده", BKN: "شکسته", OVC: "پوشیده", NSC: "بدون ابر مهم", NCD: "بدون ابر", VV: "دید عمودی" };
    lines.push("ابرها: " + clouds.map(c => {
      const m = c.match(/(FEW|SCT|BKN|OVC|NSC|NCD|VV)(\d{3})?(CB|TCU)?/);
      if (!m) return c;
      let s = map[m[1]] || m[1];
      if (m[2]) s += ` در ارتفاع ${parseInt(m[2], 10) * 100} پا`;
      if (m[3]) s += ` (${m[3]})`;
      return s;
    }).join("، "));
  }

  const tempM = raw.match(/\b(M?\d{2})\/(M?\d{2})\b/);
  if (tempM) {
    const t = tempM[1].replace("M", "-");
    const d = tempM[2].replace("M", "-");
    lines.push(`دما / نقطه شبنم: ${t}°C / ${d}°C`);
  }

  const qnhM = raw.match(/\bQ(\d{4})\b/);
  if (qnhM) lines.push(`فشار QNH: ${qnhM[1]} هکتوپاسکال`);

  const aM = raw.match(/\bA(\d{4})\b/);
  if (aM) lines.push(`فشار آلتمتر: ${aM[1].slice(0, 2)}.${aM[1].slice(2)} inHg`);

  lines.push("");
  lines.push("توجه: این تفسیر ساده و خودکار است. برای تصمیم عملیاتی از منابع رسمی استفاده کنید.");
  return lines.join("\n");
}

function decodeTafFa(raw, ap) {
  if (!raw) return "پیش‌بینی TAF در دسترس نیست.";
  const lines = [];
  lines.push(`پیش‌بینی فرودگاه: ${ap.nameFa} (${ap.icao})`);
  lines.push(`متن خام TAF:`);
  lines.push(raw);
  lines.push("");
  lines.push("تفسیر کامل دوره‌های تغییر (BECMG / TEMPO / FM) نیاز به تحلیل دقیق دارد.");
  lines.push("برای استفاده عملیاتی به بولتن رسمی مراجعه کنید.");
  return lines.join("\n");
}

// ---------- API ----------
// aviationweather.gov does not send CORS headers; use a public CORS proxy for browser fetches.
const CORS_PROXIES = [
  (u) => `https://proxy.cors.dev/${u}`,
  (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
];

async function fetchJsonViaProxy(targetUrl) {
  let lastErr = null;
  for (const build of CORS_PROXIES) {
    try {
      const r = await fetch(build(targetUrl), { cache: "no-store" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const data = await r.json();
      return data;
    } catch (e) {
      lastErr = e;
      console.warn("Proxy attempt failed", e);
    }
  }
  // Last resort: direct (works only if CORS ever becomes allowed)
  try {
    const r = await fetch(targetUrl, { cache: "no-store" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    return await r.json();
  } catch (e) {
    console.warn("Direct fetch failed", e);
    throw lastErr || e;
  }
}

async function fetchMetar(icao) {
  const url = `https://aviationweather.gov/api/data/metar?ids=${encodeURIComponent(icao)}&format=json&taf=false`;
  try {
    const data = await fetchJsonViaProxy(url);
    if (Array.isArray(data) && data.length) return data[0];
    return null;
  } catch (e) {
    console.warn("METAR fetch failed", e);
    return null;
  }
}

async function fetchTaf(icao) {
  const url = `https://aviationweather.gov/api/data/taf?ids=${encodeURIComponent(icao)}&format=json`;
  try {
    const data = await fetchJsonViaProxy(url);
    if (Array.isArray(data) && data.length) return data[0];
    return null;
  } catch (e) {
    console.warn("TAF fetch failed", e);
    return null;
  }
}

async function fetchWinds(lat, lon) {
  // Open-Meteo pressure levels
  const levels = "1000,925,850,700,500,400,300,250,200,150";
  const url = `https://api.open-meteo.com/v1/gfs?latitude=${lat}&longitude=${lon}&hourly=temperature_1000hPa,temperature_925hPa,temperature_850hPa,temperature_700hPa,temperature_500hPa,temperature_400hPa,temperature_300hPa,temperature_250hPa,temperature_200hPa,temperature_150hPa,wind_speed_1000hPa,wind_speed_925hPa,wind_speed_850hPa,wind_speed_700hPa,wind_speed_500hPa,wind_speed_400hPa,wind_speed_300hPa,wind_speed_250hPa,wind_speed_200hPa,wind_speed_150hPa,wind_direction_1000hPa,wind_direction_925hPa,wind_direction_850hPa,wind_direction_700hPa,wind_direction_500hPa,wind_direction_400hPa,wind_direction_300hPa,wind_direction_250hPa,wind_direction_200hPa,wind_direction_150hPa&forecast_days=1&wind_speed_unit=kn`;
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error("HTTP " + r.status);
    return await r.json();
  } catch (e) {
    console.warn("Winds fetch failed", e);
    return null;
  }
}

async function fetchCloudApprox(lat, lon) {
  // Use cloud cover + estimated top from Open-Meteo
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high&hourly=cloud_cover,temperature_2m&forecast_days=1`;
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error("HTTP " + r.status);
    return await r.json();
  } catch (e) {
    console.warn("Cloud fetch failed", e);
    return null;
  }
}

// ---------- UI ----------
function setAirport(icao) {
  icao = (icao || "").toUpperCase().trim();
  let ap = AIRPORTS[icao];
  if (!ap) {
    // Unknown ICAO — still try to fetch weather
    ap = {
      icao, iata: "—", nameFa: icao, nameEn: icao, city: "—", fir: "—", elev: "—",
      lat: 35.4, lon: 51.2, type: "all"
    };
  }
  state.icao = icao;
  localStorage.setItem("atc_icao", icao);

  $("#icao-display").textContent = ap.icao;
  $("#iata-display").textContent = ap.iata;
  $("#type-display").textContent = ap.type === "domestic" ? "داخلی" : (ap.type === "foreign" ? "خارجی" : "—");
  $("#type-display").className = "badge ms-1 " + (ap.type === "domestic" ? "bg-success" : "bg-info");
  $("#airport-name").textContent = ap.nameFa;
  $("#airport-meta").textContent = `${ap.nameEn} • ${ap.city} • FIR ${ap.fir} • Elev: ${ap.elev} FT`;
  $("#airport-badge").textContent = `${ap.icao}${ap.iata !== "—" ? " (" + ap.iata + ")" : ""}`;
  $("#header-sub").textContent = utcNow().slice(11, 19) + " • " + new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

  loadWeather(ap);
}

async function loadWeather(ap) {
  $("#raw-metar").textContent = "در حال بارگذاری METAR...";
  $("#dot-metar").className = "status-dot loading";
  $("#dot-taf").className = "status-dot loading";
  $("#phenomena-text").textContent = "—";
  $("#flight-rule").textContent = "—";
  $("#flight-rule").className = "flight-rule badge";
  $("#metar-rule-badge").textContent = "—";

  const [metar, taf, winds, cloud] = await Promise.all([
    fetchMetar(ap.icao),
    fetchTaf(ap.icao),
    fetchWinds(ap.lat, ap.lon),
    fetchCloudApprox(ap.lat, ap.lon),
  ]);

  state.metar = metar;
  state.taf = taf;
  state.winds = winds;
  state.cloud = cloud;

  // METAR
  if (metar) {
    const raw = metar.rawOb || metar.raw_text || metar.raw || JSON.stringify(metar);
    $("#raw-metar").textContent = raw;
    $("#panel-raw-metar").textContent = raw;
    const rule = flightRuleFromMetar(raw);
    $("#flight-rule").textContent = rule.code;
    $("#flight-rule").className = "flight-rule badge " + rule.cls;
    $("#metar-rule-badge").textContent = rule.code;
    $("#metar-rule-badge").className = "badge " + (rule.cls === "vfr" ? "bg-success" : rule.cls === "mvfr" ? "bg-primary" : rule.cls === "ifr" ? "bg-danger" : "bg-secondary");
    $("#m-station").textContent = `${ap.icao} • ${ap.fir}`;
    $("#m-time").textContent = metar.obsTime || metar.reportTime || formatUtcShort(metar.receiptTime) || "—";
    $("#m-rule").textContent = rule.code;
    $("#obs-time").textContent = "Obs: " + ($("#m-time").textContent);
    $("#metar-decoded").textContent = decodeMetarFa(raw, ap);
    $("#dot-metar").className = "status-dot ok";

    // Live stats from metar fields if present
    const wdir = metar.wdir ?? "—";
    const wspd = metar.wspd ?? "—";
    const temp = metar.temp ?? "—";
    const dewp = metar.dewp ?? "—";
    const altim = metar.altim ?? metar.qnh ?? "—";
    const visib = metar.visib ?? "—";
    $("#live-stats").innerHTML = `
      <span>Wind: ${wdir}° / ${wspd} KT</span>
      <span>Temp/Dew: ${temp}°C / ${dewp}°C</span>
      <span>QNH: ${altim}</span>
      <span>Vis: ${visib}</span>`;

    // Phenomena simple
    if (/CAVOK|NSW/.test(raw) || !/\b(RA|SN|FG|BR|HZ|TS|DZ|SH)\b/.test(raw)) {
      $("#phenomena-text").textContent = "بدون پدیده جوی خاص (NSW / No Significant Weather)";
    } else {
      $("#phenomena-text").textContent = "پدیده جوی در گزارش مشاهده می‌شود — جزئیات در تفسیر کامل";
    }
  } else {
    $("#raw-metar").textContent = "دریافت METAR ناموفق بود. اتصال اینترنت یا محدودیت CORS را بررسی کنید.";
    $("#panel-raw-metar").textContent = "—";
    $("#dot-metar").className = "status-dot err";
    $("#metar-decoded").textContent = "داده‌ای دریافت نشد.";
  }

  // TAF
  if (taf) {
    const raw = taf.rawTAF || taf.raw_text || taf.raw || JSON.stringify(taf);
    $("#panel-raw-taf").textContent = raw;
    $("#t-valid").textContent = taf.validTimeFrom && taf.validTimeTo
      ? `${taf.validTimeFrom} – ${taf.validTimeTo}`
      : (taf.bulletinTime || "—");
    $("#t-issue").textContent = taf.issueTime || taf.bulletinTime || "—";
    $("#taf-decoded").textContent = decodeTafFa(raw, ap);
    $("#dot-taf").className = "status-dot ok";
  } else {
    $("#panel-raw-taf").textContent = "دریافت TAF ناموفق بود.";
    $("#taf-decoded").textContent = "داده‌ای دریافت نشد.";
    $("#dot-taf").className = "status-dot err";
  }

  $("#sync-time").textContent = "Live Sync: " + new Date().toISOString().slice(11, 16) + " UTC";
  $("#header-sub").textContent = utcNow().slice(11, 19) + " • " + new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

  renderWinds(ap);
  renderCloud(ap);
}

function renderWinds(ap) {
  const fl = parseInt($("#fl-input").value, 10) || 240;
  const tbody = $("#wind-table tbody");
  tbody.innerHTML = "";

  if (!state.winds || !state.winds.hourly) {
    $("#w-dir-speed").textContent = "—";
    $("#w-temp").textContent = "—";
    $("#w-intensity").textContent = "—";
    $("#w-ms").textContent = "داده باد فوقانی در دسترس نیست";
    return;
  }

  const h = state.winds.hourly;
  const idx = 0; // current hour approx
  const levelMap = [
    { hPa: 1000, fl: 50 },
    { hPa: 925, fl: 90 },
    { hPa: 850, fl: 140 },
    { hPa: 700, fl: 180 },
    { hPa: 500, fl: 180 },
    { hPa: 400, fl: 240 },
    { hPa: 300, fl: 300 },
    { hPa: 250, fl: 340 },
    { hPa: 200, fl: 390 },
    { hPa: 150, fl: 450 },
  ];

  let selected = null;
  levelMap.forEach((lv) => {
    const dirKey = `wind_direction_${lv.hPa}hPa`;
    const spdKey = `wind_speed_${lv.hPa}hPa`;
    const tmpKey = `temperature_${lv.hPa}hPa`;
    const dir = h[dirKey] ? Math.round(h[dirKey][idx]) : "—";
    const spd = h[spdKey] ? Math.round(h[spdKey][idx]) : "—";
    const tmp = h[tmpKey] ? Math.round(h[tmpKey][idx]) : "—";
    const tr = document.createElement("tr");
    tr.dataset.fl = lv.fl;
    tr.innerHTML = `<td>FL${String(lv.fl).padStart(3, "0")} / ${lv.hPa} hPa</td><td>${dir}°</td><td>${spd} KT</td><td>${tmp}°C</td><td>${spd !== "—" ? "→" : ""}</td>`;
    tr.addEventListener("click", () => {
      $all("#wind-table tbody tr").forEach(r => r.classList.remove("active"));
      tr.classList.add("active");
      $("#fl-input").value = lv.fl;
      updateWindCard(dir, spd, tmp, lv.fl);
    });
    tbody.appendChild(tr);
    if (Math.abs(lv.fl - fl) < 30 || (!selected && lv.fl >= fl)) {
      selected = { dir, spd, tmp, fl: lv.fl, tr };
    }
  });

  if (selected) {
    selected.tr.classList.add("active");
    updateWindCard(selected.dir, selected.spd, selected.tmp, selected.fl);
  }
}

function updateWindCard(dir, spd, tmp, fl) {
  $("#w-dir-speed").textContent = `${dir}° / ${spd} KT`;
  const ms = typeof spd === "number" ? (spd * 0.5144).toFixed(1) : "—";
  const kmh = typeof spd === "number" ? (spd * 1.852).toFixed(0) : "—";
  $("#w-ms").textContent = typeof spd === "number" ? `معادل: ${ms} m/s • ${kmh} km/h` : "—";
  $("#w-temp").textContent = `${tmp}°C`;
  $("#w-intensity").textContent = typeof spd === "number" ? windIntensity(spd) : "—";
}

function renderCloud(ap) {
  if (!state.cloud || !state.cloud.current) {
    $("#c-top").textContent = "—";
    $("#c-top-ft").textContent = "—";
    $("#c-thickness").textContent = "—";
    $("#c-advice").textContent = "داده ابر در دسترس نیست.";
    return;
  }
  const c = state.cloud.current;
  const cover = c.cloud_cover ?? 0;
  // Approximate: if high cloud, assume top around FL250-350; simple heuristic
  let topFl = 50;
  if (c.cloud_cover_high > 50) topFl = 350;
  else if (c.cloud_cover_mid > 50) topFl = 200;
  else if (c.cloud_cover_low > 50) topFl = 80;
  else if (cover > 30) topFl = 150;
  else topFl = 50;

  const elev = typeof ap.elev === "number" ? ap.elev : 0;
  const topFt = flToFt(topFl);
  const thickness = Math.max(0, topFt - elev);

  $("#c-top").textContent = `FL${String(topFl).padStart(3, "0")}`;
  $("#c-top-ft").textContent = `${topFt.toLocaleString()} FT MSL`;
  $("#c-thickness").textContent = thickness.toLocaleString() + " FT";
  const adviceFl = topFl + 20;
  $("#c-advice").innerHTML = cover < 20
    ? "پوشش ابر کم است. محدودیت خاصی برای پرواز روی ابر گزارش نشده."
    : `جهت انجام پرواز در هوای آزاد و اجتناب از تلاطم ابرها، حداقل تراز پیشنهادی <strong>FL${adviceFl}</strong> یا بالاتر می‌باشد. (تخمینی بر اساس Open-Meteo)`;
}

function renderQuickAirports() {
  const box = $("#quick-airports");
  box.innerHTML = "";
  const list = QUICK.filter(c => {
    const a = AIRPORTS[c];
    if (state.filter === "all") return true;
    return a && a.type === state.filter;
  });
  list.forEach(code => {
    const a = AIRPORTS[code];
    if (!a) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-sm " + (code === state.icao ? "btn-primary" : "btn-outline-primary");
    btn.innerHTML = `<strong>${a.icao}</strong> / ${a.iata}<br><span style="font-size:0.65rem">${a.nameFa.slice(0, 18)}</span>`;
    btn.addEventListener("click", () => setAirport(code));
    box.appendChild(btn);
  });
}

async function loadBoard() {
  const tbody = $("#board-table tbody");
  tbody.innerHTML = `<tr><td colspan="6" class="text-center">در حال بارگذاری...</td></tr>`;
  const rows = [];
  for (const icao of BOARD_ICAOS) {
    const ap = AIRPORTS[icao];
    const m = await fetchMetar(icao);
    const raw = m ? (m.rawOb || m.raw_text || m.raw || "—") : "—";
    const rule = flightRuleFromMetar(raw);
    const wind = m ? `${m.wdir ?? "—"}/${m.wspd ?? "—"}` : "—";
    const vis = m ? (m.visib ?? "—") : "—";
    rows.push(`<tr>
      <td><button class="btn btn-link btn-sm p-0" data-icao="${icao}">${icao}</button></td>
      <td>${ap.nameFa.slice(0, 22)}</td>
      <td class="small" style="direction:ltr;text-align:left;max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${raw}</td>
      <td><span class="badge ${rule.cls === "vfr" ? "bg-success" : rule.cls === "mvfr" ? "bg-primary" : rule.cls === "ifr" ? "bg-danger" : "bg-secondary"}">${rule.code}</span></td>
      <td>${wind}</td>
      <td>${vis}</td>
    </tr>`);
  }
  tbody.innerHTML = rows.join("");
  tbody.querySelectorAll("[data-icao]").forEach(btn => {
    btn.addEventListener("click", () => {
      setAirport(btn.dataset.icao);
      showPanel("home");
    });
  });
}

function showPanel(name) {
  $all(".panel").forEach(p => p.classList.add("d-none"));
  $all(".nav-item").forEach(n => n.classList.remove("active"));

  if (name === "home" || !name) {
    $("#airport-summary").classList.remove("d-none");
    $("#feature-cards").classList.remove("d-none");
    $("#search-card")?.classList.remove("d-none");
    document.querySelector('.search-card')?.classList.remove("d-none");
    $all(".nav-item").find(n => n.dataset.panel === "home")?.classList.add("active");
    return;
  }

  document.querySelector('.search-card')?.classList.add("d-none");
  $("#airport-summary").classList.add("d-none");
  $("#feature-cards").classList.add("d-none");

  const panel = $(`#panel-${name}`);
  if (panel) panel.classList.remove("d-none");
  $all(".nav-item").find(n => n.dataset.panel === name)?.classList.add("active");

  if (name === "board") loadBoard();
  if (name === "wind") renderWinds(AIRPORTS[state.icao] || { elev: 0, lat: 35.4, lon: 51.2 });
  if (name === "cloud") renderCloud(AIRPORTS[state.icao] || { elev: 0 });
}

function initFlButtons() {
  const box = $("#fl-buttons");
  box.innerHTML = "";
  FL_LEVELS.forEach(fl => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "btn btn-sm btn-outline-secondary";
    b.textContent = `FL${String(fl).padStart(3, "0")}`;
    b.addEventListener("click", () => {
      $("#fl-input").value = fl;
      renderWinds(AIRPORTS[state.icao] || { lat: 35.4, lon: 51.2 });
    });
    box.appendChild(b);
  });
}

// ---------- Events ----------
function bindEvents() {
  $("#btn-search").addEventListener("click", () => {
    const q = $("#search-input").value.trim().toUpperCase();
    if (!q) return;
    // match ICAO or name
    let found = Object.values(AIRPORTS).find(a =>
      a.icao === q || a.iata === q || a.nameFa.includes(q) || a.nameEn.toUpperCase().includes(q)
    );
    if (found) setAirport(found.icao);
    else if (/^[A-Z]{4}$/.test(q)) setAirport(q);
    else alert("فرودگاه یافت نشد. کد ICAO چهار حرفی وارد کنید.");
  });

  $("#search-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") $("#btn-search").click();
  });

  $all(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      $all(".filter-btn").forEach(b => {
        b.classList.remove("active", "btn-primary");
        b.classList.add("btn-outline-primary");
      });
      btn.classList.add("active", "btn-primary");
      btn.classList.remove("btn-outline-primary");
      state.filter = btn.dataset.filter;
      renderQuickAirports();
    });
  });

  $("#btn-refresh").addEventListener("click", () => setAirport(state.icao));

  $all(".feature-card").forEach(card => {
    card.addEventListener("click", () => showPanel(card.dataset.panel));
  });

  $all(".nav-item").forEach(item => {
    item.addEventListener("click", () => {
      const p = item.dataset.panel;
      showPanel(p === "home" ? "home" : p);
    });
  });

  $all(".btn-back").forEach(btn => {
    btn.addEventListener("click", () => showPanel("home"));
  });

  $("#btn-fl-search").addEventListener("click", () => {
    renderWinds(AIRPORTS[state.icao] || { lat: 35.4, lon: 51.2 });
  });

  $("#link-decoded").addEventListener("click", (e) => {
    e.preventDefault();
    showPanel("metar");
  });

  window.addEventListener("online", () => { state.online = true; });
  window.addEventListener("offline", () => { state.online = false; });
}

// ---------- PWA ----------
function registerSW() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(err => console.warn("SW register failed", err));
  }
}

// ---------- Boot ----------
document.addEventListener("DOMContentLoaded", () => {
  bindEvents();
  initFlButtons();
  renderQuickAirports();
  const saved = localStorage.getItem("atc_icao") || "OIIE";
  setAirport(saved);
  registerSW();

  // Auto refresh every 5 min
  setInterval(() => {
    if (document.visibilityState === "visible") setAirport(state.icao);
  }, 5 * 60 * 1000);
});
