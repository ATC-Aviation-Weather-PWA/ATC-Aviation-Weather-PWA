/* ATC Aviation Weather PWA — full feature set (26 capabilities)
   Data: AviationWeather.gov (via CORS proxy) + Open-Meteo
   Informational only. */

const AIRPORTS = {
  OIIE:{icao:"OIIE",iata:"IKA",nameFa:"فرودگاه بین‌المللی امام خمینی",nameEn:"Tehran Imam Khomeini Intl",city:"تهران، ایران",fir:"OIIX",elev:3305,lat:35.4161,lon:51.1522,type:"domestic",rwy:29},
  OIII:{icao:"OIII",iata:"THR",nameFa:"فرودگاه بین‌المللی مهرآباد",nameEn:"Tehran Mehrabad Intl",city:"تهران، ایران",fir:"OIIX",elev:3962,lat:35.6892,lon:51.3134,type:"domestic",rwy:29},
  OIMM:{icao:"OIMM",iata:"MHD",nameFa:"فرودگاه بین‌المللی مشهد",nameEn:"Mashhad Intl",city:"مشهد، ایران",fir:"OIIX",elev:3263,lat:36.2352,lon:59.6410,type:"domestic",rwy:13},
  OISS:{icao:"OISS",iata:"SYZ",nameFa:"فرودگاه بین‌المللی شیراز",nameEn:"Shiraz Intl",city:"شیراز، ایران",fir:"OIIX",elev:4920,lat:29.5392,lon:52.5898,type:"domestic",rwy:29},
  OIFM:{icao:"OIFM",iata:"IFN",nameFa:"فرودگاه بین‌المللی اصفهان",nameEn:"Isfahan Intl",city:"اصفهان، ایران",fir:"OIIX",elev:5059,lat:32.7508,lon:51.8613,type:"domestic",rwy:26},
  OITT:{icao:"OITT",iata:"TBZ",nameFa:"فرودگاه بین‌المللی تبریز",nameEn:"Tabriz Intl",city:"تبریز، ایران",fir:"OIIX",elev:4459,lat:38.1339,lon:46.2350,type:"domestic",rwy:12},
  OIKB:{icao:"OIKB",iata:"BND",nameFa:"فرودگاه بندرعباس",nameEn:"Bandar Abbas Intl",city:"بندرعباس، ایران",fir:"OIIX",elev:22,lat:27.2183,lon:56.3778,type:"domestic",rwy:21},
  OIBK:{icao:"OIBK",iata:"KIH",nameFa:"فرودگاه کیش",nameEn:"Kish Intl",city:"کیش، ایران",fir:"OIIX",elev:101,lat:26.5262,lon:53.9802,type:"domestic",rwy:27},
  OIIP:{icao:"OIIP",iata:"PYK",nameFa:"فرودگاه پیام کرج",nameEn:"Payam Karaj",city:"کرج، ایران",fir:"OIIX",elev:4170,lat:35.7761,lon:50.8267,type:"domestic",rwy:30},
  OIAA:{icao:"OIAA",iata:"AWZ",nameFa:"فرودگاه اهواز",nameEn:"Ahvaz Intl",city:"اهواز، ایران",fir:"OIIX",elev:66,lat:31.3374,lon:48.7620,type:"domestic",rwy:30},
  OIAW:{icao:"OIAW",iata:"AWZ",nameFa:"فرودگاه اهواز (OIAW)",nameEn:"Ahwaz",city:"اهواز، ایران",fir:"OIIX",elev:66,lat:31.3374,lon:48.7620,type:"domestic",rwy:30},
  OMDB:{icao:"OMDB",iata:"DXB",nameFa:"فرودگاه دبی",nameEn:"Dubai Intl",city:"دبی",fir:"OMAE",elev:62,lat:25.2528,lon:55.3644,type:"foreign",rwy:30},
  OTHH:{icao:"OTHH",iata:"DOH",nameFa:"فرودگاه حمد",nameEn:"Hamad Intl",city:"دوحه",fir:"OTBB",elev:13,lat:25.2731,lon:51.6081,type:"foreign",rwy:16},
  LTFM:{icao:"LTFM",iata:"IST",nameFa:"فرودگاه استانبول",nameEn:"Istanbul Airport",city:"استانبول",fir:"LTBB",elev:325,lat:41.2753,lon:28.7519,type:"foreign",rwy:34},
  EGLL:{icao:"EGLL",iata:"LHR",nameFa:"هیثرو لندن",nameEn:"London Heathrow",city:"لندن",fir:"EGTT",elev:83,lat:51.47,lon:-0.4543,type:"foreign",rwy:27},
  EDDF:{icao:"EDDF",iata:"FRA",nameFa:"فرانکفورت",nameEn:"Frankfurt Main",city:"فرانکفورت",fir:"EDGG",elev:364,lat:50.0379,lon:8.5622,type:"foreign",rwy:25},
  KJFK:{icao:"KJFK",iata:"JFK",nameFa:"جان اف کندی",nameEn:"JFK Intl",city:"نیویورک",fir:"KZNY",elev:13,lat:40.6398,lon:-73.7789,type:"foreign",rwy:31},
  RJTT:{icao:"RJTT",iata:"HND",nameFa:"هانه‌دا",nameEn:"Tokyo Haneda",city:"توکیو",fir:"RJJJ",elev:21,lat:35.5523,lon:139.7798,type:"foreign",rwy:34},
  OEJN:{icao:"OEJN",iata:"JED",nameFa:"جده",nameEn:"King Abdulaziz",city:"جده",fir:"OEJD",elev:48,lat:21.6796,lon:39.1565,type:"foreign",rwy:34},
  OERK:{icao:"OERK",iata:"RUH",nameFa:"ریاض",nameEn:"King Khalid",city:"ریاض",fir:"OEJD",elev:2049,lat:24.9576,lon:46.6988,type:"foreign",rwy:33},
};

const QUICK = ["OIIE","OIII","OIMM","OISS","OIFM","OITT","OIKB","OIBK","OIAA","OMDB","OTHH","LTFM","EGLL","KJFK"];
const BOARD_ICAOS = ["OIIE","OIII","OIMM","OISS","OIFM","OITT","OIKB","OIBK","OIAA"];
const FL_LEVELS = [50,90,100,140,180,240,280,300,340,370,390,450];

const I18N = {
  fa: { search_title:"جستجو و انتخاب فرودگاه‌ها", domestic:"فرودگاه‌های داخلی", foreign:"فرودگاه‌های خارجی", all:"کلیه فرودگاه‌ها", live_status:"وضعیت لحظه‌ای", phenomena:"پدیده‌های جوی", notes:"یادداشت عملیاتی (محلی)" },
  en: { search_title:"Search airports", domestic:"Domestic", foreign:"International", all:"Worldwide", live_status:"Live conditions", phenomena:"Weather phenomena", notes:"Local ops notes" }
};

let state = {
  icao: "OIIE", filter: "domestic", lang: "fa", theme: "light",
  metar: null, taf: null, winds: null, cloud: null, trend: null,
  fetchedAt: null, map: null, mapReady: false, boardCache: [],
  notifyEnabled: false,
};

const $ = s => document.querySelector(s);
const $all = s => [...document.querySelectorAll(s)];
const LS = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
};

function utcNow() {
  return new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC";
}

function flightRuleFromMetar(raw, m) {
  if (m && m.fltCat) {
    const c = String(m.fltCat).toUpperCase();
    const map = { VFR:"vfr", MVFR:"mvfr", IFR:"ifr", LIFR:"lifr" };
    return { code: c, cls: map[c] || "" };
  }
  if (!raw) return { code: "—", cls: "" };
  const hasCavok = /CAVOK/.test(raw);
  const visM = raw.match(/\b(\d{4})\b/);
  const vis = visM ? parseInt(visM[1], 10) : 9999;
  const ceilM = raw.match(/\b(BKN|OVC)(\d{3})\b/g);
  let ceiling = 999;
  if (ceilM) ceiling = Math.min(...ceilM.map(x => parseInt(x.slice(3), 10)));
  if (hasCavok || (vis >= 5000 && ceiling >= 30)) return { code: "VFR", cls: "vfr" };
  if (vis >= 3000 && ceiling >= 10) return { code: "MVFR", cls: "mvfr" };
  if (vis >= 1000 && ceiling >= 5) return { code: "IFR", cls: "ifr" };
  return { code: "LIFR", cls: "lifr" };
}

function windIntensity(kt) {
  if (kt == null || isNaN(kt)) return "—";
  if (kt < 10) return "LIGHT";
  if (kt < 25) return "MODERATE";
  if (kt < 40) return "STRONG";
  return "SEVERE";
}

/* Density altitude (approx, ft) from elev ft, temp C, altim hPa */
function densityAltitude(elevFt, tempC, qnh) {
  if (tempC == null || elevFt == null) return null;
  const pressAlt = elevFt + (1013.25 - (qnh || 1013.25)) * 30;
  const isa = 15 - (elevFt / 1000) * 2;
  const da = pressAlt + 120 * (tempC - isa);
  return Math.round(da);
}

function crosswind(windDir, windSpd, rwy) {
  if (windDir == null || windSpd == null || rwy == null) return null;
  const rwyHdg = rwy * 10;
  let ang = Math.abs(windDir - rwyHdg) % 360;
  if (ang > 180) ang = 360 - ang;
  const rad = ang * Math.PI / 180;
  const xw = Math.round(windSpd * Math.sin(rad));
  const hw = Math.round(windSpd * Math.cos(rad));
  return { xw: Math.abs(xw), hw, ang };
}

function goNoGo(metar, raw) {
  if (!metar && !raw) return { level: "UNK", label: "UNKNOWN", reason: "بدون داده" };
  const rule = flightRuleFromMetar(raw, metar);
  const wspd = metar?.wspd ?? 0;
  const gust = metar?.wgst ?? 0;
  const vis = typeof metar?.visib === "number" ? metar.visib : (parseInt(String(metar?.visib||"9999"),10)||9999);
  const reasons = [];
  if (rule.code === "LIFR") reasons.push("LIFR");
  if (rule.code === "IFR") reasons.push("IFR");
  if (wspd >= 35 || gust >= 45) reasons.push("باد شدید");
  if (vis < 1.5 || (typeof vis === "number" && vis < 1500 && vis > 20)) reasons.push("دید کم");
  if (/TS|SQ|FC|GR/.test(raw || "")) reasons.push("رعد/توفان");
  if (reasons.length >= 2 || rule.code === "LIFR" || /TS|FC/.test(raw || ""))
    return { level: "NOGO", label: "NO-GO", reason: reasons.join(" • ") || rule.code };
  if (reasons.length === 1 || rule.code === "IFR" || rule.code === "MVFR" || wspd >= 25)
    return { level: "CAUTION", label: "CAUTION", reason: reasons.join(" • ") || rule.code };
  return { level: "GO", label: "GO", reason: rule.code + " • شرایط مناسب" };
}

function decodeMetarFa(raw, ap) {
  if (!raw) return "گزارش در دسترس نیست.";
  const L = [];
  L.push(`فرودگاه: ${ap.nameFa} (${ap.icao})`);
  L.push(`خام: ${raw}`);
  L.push("");
  const t = raw.match(/\b(\d{2})(\d{2})(\d{2})Z\b/);
  if (t) L.push(`زمان: روز ${t[1]} / ${t[2]}:${t[3]} UTC`);
  const w = raw.match(/\b(\d{3}|VRB)(\d{2,3})(G(\d{2,3}))?KT\b/);
  if (w) L.push(`باد: ${w[1]==="VRB"?"متغیر":w[1]+"°"} / ${w[2]}KT` + (w[4]?` G${w[4]}`:""));
  if (/CAVOK/.test(raw)) L.push("CAVOK — دید و سقف عالی");
  else {
    const v = raw.match(/\b(\d{4})\b/);
    if (v) L.push(`دید: ${+v[1]>=9999?"۱۰+ کیلومتر":v[1]+" متر"}`);
  }
  const clouds = raw.match(/\b(FEW|SCT|BKN|OVC|NSC|NCD|VV)(\d{3})?(CB|TCU)?\b/g);
  if (clouds) {
    const map = {FEW:"کم",SCT:"پراکنده",BKN:"شکسته",OVC:"پوشیده",NSC:"بدون ابر مهم",NCD:"بدون ابر",VV:"دید عمودی"};
    L.push("ابر: " + clouds.map(c => {
      const m = c.match(/(FEW|SCT|BKN|OVC|NSC|NCD|VV)(\d{3})?(CB|TCU)?/);
      if (!m) return c;
      return (map[m[1]]||m[1]) + (m[2]?` ${+m[2]*100}ft`:"") + (m[3]?` ${m[3]}`:"");
    }).join("، "));
  }
  const td = raw.match(/\b(M?\d{2})\/(M?\d{2})\b/);
  if (td) L.push(`دما/شبنم: ${td[1].replace("M","-")}°C / ${td[2].replace("M","-")}°C`);
  const q = raw.match(/\bQ(\d{4})\b/);
  if (q) L.push(`QNH: ${q[1]} hPa`);
  // TEMPO/BECMG hints if in TAF-like but for SPECI remarks
  if (/RE|TEMPO|BECMG|FM/.test(raw)) L.push("توجه: گروه تغییر/پدیده اخیر در گزارش دیده می‌شود.");
  L.push("");
  L.push("تفسیر خودکار — تصمیم عملیاتی فقط از منبع رسمی.");
  return L.join("\n");
}

function decodeTafFa(raw, ap) {
  if (!raw) return "TAF در دسترس نیست.";
  const L = [`TAF ${ap.nameFa} (${ap.icao})`, raw, ""];
  const parts = raw.split(/\s(?=FM\d|TEMPO|BECMG|PROB\d{2})/);
  if (parts.length > 1) {
    L.push("بخش‌ها:");
    parts.forEach((p, i) => L.push(`${i + 1}) ${p.trim().slice(0, 120)}`));
  }
  L.push("", "TEMPO=موقت • BECMG=تدریجی • FM=از زمان مشخص", "مرجع رسمی را ملاک قرار دهید.");
  return L.join("\n");
}

/* ---------- API with CORS proxy + cache ---------- */
const CORS_PROXIES = [
  u => `https://proxy.cors.dev/${u}`,
  u => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
];
const memCache = new Map();

async function fetchJsonViaProxy(url, ttlMs = 60000) {
  const hit = memCache.get(url);
  if (hit && Date.now() - hit.t < ttlMs) return hit.d;
  let last;
  for (const build of CORS_PROXIES) {
    try {
      const r = await fetch(build(url), { cache: "no-store" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const d = await r.json();
      memCache.set(url, { t: Date.now(), d });
      return d;
    } catch (e) { last = e; }
  }
  try {
    const r = await fetch(url, { cache: "no-store" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const d = await r.json();
    memCache.set(url, { t: Date.now(), d });
    return d;
  } catch (e) { throw last || e; }
}

async function fetchMetar(icao) {
  try {
    const d = await fetchJsonViaProxy(`https://aviationweather.gov/api/data/metar?ids=${encodeURIComponent(icao)}&format=json`);
    return Array.isArray(d) && d[0] ? d[0] : null;
  } catch { return null; }
}
async function fetchTaf(icao) {
  try {
    const d = await fetchJsonViaProxy(`https://aviationweather.gov/api/data/taf?ids=${encodeURIComponent(icao)}&format=json`);
    return Array.isArray(d) && d[0] ? d[0] : null;
  } catch { return null; }
}
async function fetchSigmet() {
  try {
    const d = await fetchJsonViaProxy(`https://aviationweather.gov/api/data/airsigmet?format=json`, 120000);
    return Array.isArray(d) ? d.slice(0, 30) : [];
  } catch { return []; }
}
async function fetchPirep(lat, lon) {
  try {
    // bbox around point ~5 deg
    const d = await fetchJsonViaProxy(
      `https://aviationweather.gov/api/data/pirep?format=json&age=3&distance=150&lat=${lat}&lon=${lon}`,
      120000
    );
    return Array.isArray(d) ? d.slice(0, 15) : [];
  } catch { return []; }
}
async function fetchWinds(lat, lon) {
  const url = `https://api.open-meteo.com/v1/gfs?latitude=${lat}&longitude=${lon}&hourly=temperature_1000hPa,temperature_925hPa,temperature_850hPa,temperature_700hPa,temperature_500hPa,temperature_400hPa,temperature_300hPa,temperature_250hPa,temperature_200hPa,temperature_150hPa,wind_speed_1000hPa,wind_speed_925hPa,wind_speed_850hPa,wind_speed_700hPa,wind_speed_500hPa,wind_speed_400hPa,wind_speed_300hPa,wind_speed_250hPa,wind_speed_200hPa,wind_speed_150hPa,wind_direction_1000hPa,wind_direction_925hPa,wind_direction_850hPa,wind_direction_700hPa,wind_direction_500hPa,wind_direction_400hPa,wind_direction_300hPa,wind_direction_250hPa,wind_direction_200hPa,wind_direction_150hPa&forecast_days=1&wind_speed_unit=kn`;
  try { return await (await fetch(url)).json(); } catch { return null; }
}
async function fetchCloud(lat, lon) {
  try {
    return await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high`)).json();
  } catch { return null; }
}
async function fetchTrend(lat, lon) {
  try {
    return await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,wind_speed_10m,visibility&forecast_days=1&wind_speed_unit=kn`)).json();
  } catch { return null; }
}

/* ---------- UI helpers ---------- */
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  LS.set("atc_theme", theme);
  const icon = $("#btn-theme i");
  if (icon) icon.className = theme === "dark" ? "bi bi-sun" : "bi bi-moon-stars";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0f172a" : "#026AA7");
}

function applyLang(lang) {
  state.lang = lang;
  LS.set("atc_lang", lang);
  $("#btn-lang").textContent = lang === "fa" ? "EN" : "FA";
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  const dict = I18N[lang] || I18N.fa;
  $all("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.textContent = dict[k];
  });
}

function getFavs() { return LS.get("atc_favs", []); }
function toggleFav(icao) {
  let f = getFavs();
  if (f.includes(icao)) f = f.filter(x => x !== icao);
  else f.push(icao);
  LS.set("atc_favs", f);
  renderFavs();
  renderQuickAirports();
}
function renderFavs() {
  const row = $("#fav-row");
  if (!row) return;
  const f = getFavs();
  row.innerHTML = f.length ? `<span class="small text-muted">★ </span>` + f.map(c =>
    `<button type="button" class="btn btn-sm btn-outline-warning me-1 mb-1 fav-chip" data-icao="${c}">${c}</button>`
  ).join("") : "";
  row.querySelectorAll(".fav-chip").forEach(b => b.addEventListener("click", () => setAirport(b.dataset.icao)));
  const star = $("#btn-fav i");
  if (star) star.className = f.includes(state.icao) ? "bi bi-star-fill" : "bi bi-star";
}

function updateDataAge() {
  const el = $("#data-age");
  if (!el || !state.fetchedAt) { if (el) el.textContent = "—"; return; }
  const min = Math.round((Date.now() - state.fetchedAt) / 60000);
  el.textContent = min <= 0 ? "تازه" : `${min}د پیش`;
  el.className = "badge data-age " + (min < 10 ? "age-fresh" : min < 30 ? "age-ok" : "age-stale");
}

function setGono(metar, raw) {
  const g = goNoGo(metar, raw);
  const badge = $("#gono-badge");
  const det = $("#gono-detail");
  badge.textContent = g.label;
  badge.className = "gono-badge gono-" + g.level.toLowerCase();
  det.textContent = g.reason;
}

function updateCrosswind(metar, ap) {
  const rwy = parseInt($("#rwy-input").value, 10) || ap.rwy || 29;
  const r = crosswind(metar?.wdir, metar?.wspd, rwy);
  const el = $("#xwind-result");
  if (!r) { el.textContent = "—"; return; }
  el.textContent = `XW ${r.xw}KT • HW ${r.hw}KT • زاویه ${r.ang}°`;
}

function setAirport(icao) {
  icao = (icao || "").toUpperCase().trim();
  let ap = AIRPORTS[icao];
  if (!ap) {
    ap = { icao, iata: "—", nameFa: icao, nameEn: icao, city: "—", fir: "—", elev: 0, lat: 35.4, lon: 51.2, type: "all", rwy: 27 };
  }
  state.icao = icao;
  LS.set("atc_icao", icao);
  history.replaceState(null, "", `?icao=${icao}`);

  $("#icao-display").textContent = ap.icao;
  $("#iata-display").textContent = ap.iata;
  $("#type-display").textContent = ap.type === "domestic" ? "داخلی" : ap.type === "foreign" ? "خارجی" : "—";
  $("#type-display").className = "badge ms-1 " + (ap.type === "domestic" ? "bg-success" : "bg-info");
  $("#airport-name").textContent = state.lang === "en" ? ap.nameEn : ap.nameFa;
  $("#airport-meta").textContent = `${ap.nameEn} • ${ap.city} • FIR ${ap.fir} • Elev ${ap.elev} FT`;
  $("#airport-badge").textContent = `${ap.icao}${ap.iata !== "—" ? " (" + ap.iata + ")" : ""}`;
  $("#header-sub").textContent = utcNow().slice(11, 19) + " • " + new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  if (ap.rwy) $("#rwy-input").value = ap.rwy;

  const notes = LS.get("atc_notes", {});
  $("#local-notes").value = notes[icao] || "";

  renderFavs();
  loadWeather(ap);
}

async function loadWeather(ap) {
  $("#raw-metar").textContent = "در حال بارگذاری...";
  $("#dot-metar").className = "status-dot loading";
  $("#dot-taf").className = "status-dot loading";

  const [metar, taf, winds, cloud, trend] = await Promise.all([
    fetchMetar(ap.icao), fetchTaf(ap.icao), fetchWinds(ap.lat, ap.lon), fetchCloud(ap.lat, ap.lon), fetchTrend(ap.lat, ap.lon)
  ]);

  state.metar = metar; state.taf = taf; state.winds = winds; state.cloud = cloud; state.trend = trend;
  state.fetchedAt = Date.now();
  updateDataAge();

  if (metar) {
    const raw = metar.rawOb || metar.raw_text || metar.raw || "";
    $("#raw-metar").textContent = raw;
    $("#panel-raw-metar").textContent = raw;
    const rule = flightRuleFromMetar(raw, metar);
    $("#flight-rule").textContent = rule.code;
    $("#flight-rule").className = "flight-rule badge " + rule.cls;
    $("#metar-rule-badge").textContent = rule.code;
    $("#metar-rule-badge").className = "badge " + ({vfr:"bg-success",mvfr:"bg-primary",ifr:"bg-danger",lifr:"bg-secondary"}[rule.cls]||"bg-secondary");
    $("#m-station").textContent = `${ap.icao} • ${ap.fir}`;
    $("#m-time").textContent = metar.reportTime || metar.obsTime || "—";
    $("#m-rule").textContent = rule.code;
    $("#obs-time").textContent = "Obs: " + ($("#m-time").textContent);
    $("#metar-decoded").textContent = decodeMetarFa(raw, ap);
    $("#dot-metar").className = "status-dot ok";
    $("#live-stats").innerHTML = `
      <span>Wind: ${metar.wdir ?? "—"}° / ${metar.wspd ?? "—"} KT${metar.wgst ? " G"+metar.wgst : ""}</span>
      <span>Temp/Dew: ${metar.temp ?? "—"}° / ${metar.dewp ?? "—"}°</span>
      <span>QNH: ${metar.altim ?? "—"}</span>
      <span>Vis: ${metar.visib ?? "—"}</span>`;
    const da = densityAltitude(ap.elev, metar.temp, metar.altim);
    $("#density-alt").textContent = da != null ? `Density Altitude: ${da.toLocaleString()} FT` : "Density Altitude: —";
    $("#phenomena-text").textContent = /CAVOK|NSW/.test(raw) || !/\b(RA|SN|FG|BR|HZ|TS|DZ|SH|FZ)\b/.test(raw)
      ? "بدون پدیده جوی خاص (NSW)" : "پدیده جوی در گزارش — جزئیات در تفسیر";
    setGono(metar, raw);
    updateCrosswind(metar, ap);
    maybeNotify(rule, ap);
  } else {
    $("#raw-metar").textContent = "دریافت METAR ناموفق (CORS/شبکه).";
    $("#dot-metar").className = "status-dot err";
    setGono(null, null);
  }

  if (taf) {
    const raw = taf.rawTAF || taf.raw_text || taf.raw || "";
    $("#panel-raw-taf").textContent = raw;
    $("#t-valid").textContent = taf.validTimeFrom && taf.validTimeTo ? `${taf.validTimeFrom} – ${taf.validTimeTo}` : "—";
    $("#t-issue").textContent = taf.issueTime || taf.bulletinTime || "—";
    $("#taf-decoded").textContent = decodeTafFa(raw, ap);
    $("#dot-taf").className = "status-dot ok";
  } else {
    $("#panel-raw-taf").textContent = "TAF ناموفق";
    $("#dot-taf").className = "status-dot err";
  }

  $("#sync-time").textContent = "Live Sync: " + new Date().toISOString().slice(11, 16) + " UTC";
  renderWinds(ap);
  renderCloud(ap);
}

function renderWinds(ap) {
  const fl = parseInt($("#fl-input")?.value, 10) || 240;
  const tbody = $("#wind-table tbody");
  if (!tbody) return;
  tbody.innerHTML = "";
  const chart = $("#wind-chart");
  if (!state.winds?.hourly) {
    $("#w-dir-speed").textContent = "—";
    if (chart) chart.innerHTML = "<div class='text-muted small p-2'>داده باد نیست</div>";
    return;
  }
  const h = state.winds.hourly, idx = 0;
  const levels = [
    {hPa:1000,fl:50},{hPa:925,fl:90},{hPa:850,fl:140},{hPa:700,fl:180},
    {hPa:500,fl:180},{hPa:400,fl:240},{hPa:300,fl:300},{hPa:250,fl:340},
    {hPa:200,fl:390},{hPa:150,fl:450}
  ];
  let selected = null;
  const bars = [];
  levels.forEach(lv => {
    const dir = h[`wind_direction_${lv.hPa}hPa`] ? Math.round(h[`wind_direction_${lv.hPa}hPa`][idx]) : "—";
    const spd = h[`wind_speed_${lv.hPa}hPa`] ? Math.round(h[`wind_speed_${lv.hPa}hPa`][idx]) : "—";
    const tmp = h[`temperature_${lv.hPa}hPa`] ? Math.round(h[`temperature_${lv.hPa}hPa`][idx]) : "—";
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>FL${String(lv.fl).padStart(3,"0")}</td><td>${dir}°</td><td>${spd}</td><td>${tmp}°</td><td>${typeof dir==="number"?"→":""}</td>`;
    tr.addEventListener("click", () => {
      $all("#wind-table tbody tr").forEach(r => r.classList.remove("active"));
      tr.classList.add("active");
      $("#fl-input").value = lv.fl;
      updateWindCard(dir, spd, tmp);
    });
    tbody.appendChild(tr);
    if (typeof spd === "number") bars.push({ fl: lv.fl, spd, dir, tmp });
    if (!selected && Math.abs(lv.fl - fl) < 40) selected = { dir, spd, tmp, tr };
  });
  if (selected) { selected.tr.classList.add("active"); updateWindCard(selected.dir, selected.spd, selected.tmp); }
  // simple vertical bars
  if (chart && bars.length) {
    const max = Math.max(...bars.map(b => b.spd), 1);
    chart.innerHTML = bars.map(b => {
      const hgt = Math.max(8, (b.spd / max) * 100);
      return `<div class="wbar" title="FL${b.fl} ${b.spd}KT ${b.dir}°"><div class="wbar-fill" style="height:${hgt}%"></div><span>FL${b.fl}</span></div>`;
    }).join("");
  }
}

function updateWindCard(dir, spd, tmp) {
  $("#w-dir-speed").textContent = `${dir}° / ${spd} KT`;
  $("#w-ms").textContent = typeof spd === "number" ? `${(spd*0.5144).toFixed(1)} m/s • ${(spd*1.852).toFixed(0)} km/h` : "—";
  $("#w-temp").textContent = `${tmp}°C`;
  $("#w-intensity").textContent = typeof spd === "number" ? windIntensity(spd) : "—";
}

function renderCloud(ap) {
  if (!state.cloud?.current) {
    $("#c-top").textContent = "—"; return;
  }
  const c = state.cloud.current;
  let topFl = 50;
  if (c.cloud_cover_high > 50) topFl = 350;
  else if (c.cloud_cover_mid > 50) topFl = 200;
  else if (c.cloud_cover_low > 50) topFl = 80;
  else if ((c.cloud_cover||0) > 30) topFl = 150;
  const elev = ap.elev || 0;
  const topFt = topFl * 100;
  $("#c-top").textContent = `FL${String(topFl).padStart(3,"0")}`;
  $("#c-top-ft").textContent = `${topFt.toLocaleString()} FT MSL`;
  $("#c-thickness").textContent = Math.max(0, topFt - elev).toLocaleString() + " FT";
  $("#c-advice").innerHTML = (c.cloud_cover||0) < 20
    ? "پوشش ابر کم."
    : `پیشنهاد پرواز روی ابر: حداقل <strong>FL${topFl+20}</strong> (تخمینی Open-Meteo)`;
}

function renderQuickAirports() {
  const box = $("#quick-airports");
  if (!box) return;
  box.innerHTML = "";
  QUICK.filter(c => {
    const a = AIRPORTS[c];
    if (state.filter === "all") return true;
    return a && a.type === state.filter;
  }).forEach(code => {
    const a = AIRPORTS[code];
    if (!a) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-sm " + (code === state.icao ? "btn-primary" : "btn-outline-primary");
    btn.innerHTML = `<strong>${a.icao}</strong>/${a.iata}`;
    btn.addEventListener("click", () => setAirport(code));
    box.appendChild(btn);
  });
}

async function loadBoard() {
  const tbody = $("#board-table tbody");
  tbody.innerHTML = `<tr><td colspan="7" class="text-center">بارگذاری...</td></tr>`;
  const rows = [];
  const filter = $("#board-filter")?.value || "all";
  state.boardCache = [];
  for (const icao of BOARD_ICAOS) {
    const ap = AIRPORTS[icao];
    const m = await fetchMetar(icao);
    const raw = m ? (m.rawOb || m.raw_text || "") : "—";
    const rule = flightRuleFromMetar(raw, m);
    const g = goNoGo(m, raw);
    const item = { icao, ap, m, raw, rule, g };
    state.boardCache.push(item);
    if (filter === "vfr" && rule.code !== "VFR") continue;
    if (filter === "ifr" && !["IFR","LIFR"].includes(rule.code)) continue;
    if (filter === "domestic" && ap.type !== "domestic") continue;
    rows.push(`<tr>
      <td><button class="btn btn-link btn-sm p-0" data-icao="${icao}">${icao}</button></td>
      <td>${ap.nameFa.slice(0,18)}</td>
      <td class="small" style="direction:ltr;text-align:left;max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${raw}</td>
      <td><span class="badge ${rule.cls==="vfr"?"bg-success":rule.cls==="mvfr"?"bg-primary":rule.cls==="ifr"?"bg-danger":"bg-secondary"}">${rule.code}</span></td>
      <td>${m?`${m.wdir??"—"}/${m.wspd??"—"}`:"—"}</td>
      <td>${m?.visib??"—"}</td>
      <td><span class="badge gono-${g.level.toLowerCase()}">${g.label}</span></td>
    </tr>`);
  }
  tbody.innerHTML = rows.join("") || `<tr><td colspan="7">موردی نیست</td></tr>`;
  tbody.querySelectorAll("[data-icao]").forEach(b => b.addEventListener("click", () => { setAirport(b.dataset.icao); showPanel("home"); }));
}

async function loadSigmet() {
  $("#sigmet-list").textContent = "بارگذاری SIGMET...";
  $("#pirep-list").textContent = "بارگذاری PIREP...";
  const ap = AIRPORTS[state.icao] || { lat: 35.4, lon: 51.2 };
  const [sigs, pireps] = await Promise.all([fetchSigmet(), fetchPirep(ap.lat, ap.lon)]);
  $("#sigmet-list").innerHTML = sigs.length
    ? sigs.slice(0, 12).map(s => {
        const raw = s.rawAirSigmet || s.raw || s.hazard || JSON.stringify(s).slice(0, 180);
        return `<div class="sig-item"><strong>${s.hazard || s.airsigmetType || "SIGMET"}</strong><pre class="raw-text small mb-0">${raw}</pre></div>`;
      }).join("")
    : "<div class='text-muted'>مورد فعالی دریافت نشد یا محدودیت شبکه</div>";
  $("#pirep-list").innerHTML = pireps.length
    ? pireps.slice(0, 10).map(p => `<div class="sig-item small"><pre class="raw-text mb-0">${p.rawOb || p.raw || JSON.stringify(p).slice(0,160)}</pre></div>`).join("")
    : "<div class='text-muted'>PIREP در محدوده نیست / در دسترس نیست</div>";
}

function initMap(ap) {
  const el = $("#map");
  if (!el || typeof L === "undefined") return;
  if (state.map) { state.map.remove(); state.map = null; }
  state.map = L.map(el).setView([ap.lat, ap.lon], 7);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap", maxZoom: 18
  }).addTo(state.map);
  L.marker([ap.lat, ap.lon]).addTo(state.map).bindPopup(`${ap.icao} ${ap.nameEn}`).openPopup();
  setTimeout(() => state.map.invalidateSize(), 200);
}

async function runCompare() {
  const a = ($("#cmp-a").value || "OIIE").toUpperCase();
  const b = ($("#cmp-b").value || "OIII").toUpperCase();
  const box = $("#compare-result");
  box.innerHTML = "بارگذاری...";
  const [ma, mb] = await Promise.all([fetchMetar(a), fetchMetar(b)]);
  const card = (icao, m) => {
    const raw = m ? (m.rawOb || "") : "—";
    const rule = flightRuleFromMetar(raw, m);
    const g = goNoGo(m, raw);
    return `<div class="col-md-6"><div class="info-tile">
      <div class="fw-bold">${icao}</div>
      <div class="badge ${rule.cls==="vfr"?"bg-success":"bg-secondary"}">${rule.code}</div>
      <span class="badge gono-${g.level.toLowerCase()}">${g.label}</span>
      <pre class="raw-text small mt-2">${raw}</pre>
      <div class="small">Wind ${m?.wdir??"—"}/${m?.wspd??"—"} • Vis ${m?.visib??"—"} • ${m?.temp??"—"}°C</div>
    </div></div>`;
  };
  box.innerHTML = card(a, ma) + card(b, mb);
}

async function runRoute() {
  const dep = ($("#route-dep").value || "OIII").toUpperCase();
  const arr = ($("#route-arr").value || "OIMM").toUpperCase();
  const box = $("#route-result");
  box.innerHTML = "Briefing...";
  const [md, ma] = await Promise.all([fetchMetar(dep), fetchMetar(arr)]);
  const rd = flightRuleFromMetar(md?.rawOb, md);
  const ra = flightRuleFromMetar(ma?.rawOb, ma);
  box.innerHTML = `
    <div class="row g-2">
      <div class="col-md-6 info-tile"><strong>DEP ${dep}</strong> ${rd.code}<pre class="raw-text small">${md?.rawOb||"—"}</pre></div>
      <div class="col-md-6 info-tile"><strong>ARR ${arr}</strong> ${ra.code}<pre class="raw-text small">${ma?.rawOb||"—"}</pre></div>
    </div>
    <p class="small mt-2 text-muted">برای باد مسیر از پنل WIND روی هر فرودگاه استفاده کنید. این brief جایگزین briefing رسمی نیست.</p>`;
}

function drawTrend() {
  const c = $("#trend-canvas");
  if (!c || !state.trend?.hourly) return;
  const ctx = c.getContext("2d");
  const W = c.width, H = c.height;
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--card-bg") || "#fff";
  ctx.fillRect(0, 0, W, H);
  const temps = state.trend.hourly.temperature_2m?.slice(0, 24) || [];
  const winds = state.trend.hourly.wind_speed_10m?.slice(0, 24) || [];
  if (!temps.length) return;
  const minT = Math.min(...temps), maxT = Math.max(...temps);
  const maxW = Math.max(...winds, 1);
  const pad = 30;
  const x = i => pad + (i / (temps.length - 1)) * (W - pad * 2);
  const yT = v => H - pad - ((v - minT) / (maxT - minT || 1)) * (H - pad * 2);
  const yW = v => H - pad - (v / maxW) * (H - pad * 2) * 0.5;
  ctx.strokeStyle = "#0ea5e9"; ctx.lineWidth = 2; ctx.beginPath();
  temps.forEach((v, i) => i ? ctx.lineTo(x(i), yT(v)) : ctx.moveTo(x(i), yT(v)));
  ctx.stroke();
  ctx.strokeStyle = "#f59e0b"; ctx.beginPath();
  winds.forEach((v, i) => i ? ctx.lineTo(x(i), yW(v)) : ctx.moveTo(x(i), yW(v)));
  ctx.stroke();
  ctx.fillStyle = "#64748b"; ctx.font = "12px Inter,sans-serif";
  ctx.fillText("Temp °C", pad, 16);
  ctx.fillStyle = "#f59e0b"; ctx.fillText("Wind KT", pad + 70, 16);
}

function buildPrint() {
  const ap = AIRPORTS[state.icao] || { nameFa: state.icao, icao: state.icao };
  const raw = state.metar?.rawOb || $("#raw-metar")?.textContent || "—";
  const taf = state.taf?.rawTAF || $("#panel-raw-taf")?.textContent || "—";
  const g = goNoGo(state.metar, raw);
  $("#print-area").innerHTML = `
    <h3>ATC Weather Brief — ${ap.icao}</h3>
    <p>${ap.nameFa} • ${utcNow()}</p>
    <p><strong>${g.label}</strong> — ${g.reason}</p>
    <h5>METAR</h5><pre class="raw-text">${raw}</pre>
    <h5>TAF</h5><pre class="raw-text">${taf}</pre>
    <p class="small">Informational only. Not for operational decision without official sources.</p>`;
}



/* ---------- Flight Plan Builder (ICAO-style) ---------- */
function haversineNm(lat1, lon1, lat2, lon2) {
  const R = 3440.065; // NM
  const toR = d => d * Math.PI / 180;
  const dLat = toR(lat2 - lat1), dLon = toR(lon2 - lon1);
  const a = Math.sin(dLat/2)**2 + Math.cos(toR(lat1))*Math.cos(toR(lat2))*Math.sin(dLon/2)**2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function defaultEobt() {
  const d = new Date();
  d.setUTCMinutes(d.getUTCMinutes() + 45);
  return String(d.getUTCHours()).padStart(2,"0") + String(d.getUTCMinutes()).padStart(2,"0");
}

function defaultDof() {
  const d = new Date();
  return String(d.getUTCFullYear()).slice(2) + String(d.getUTCMonth()+1).padStart(2,"0") + String(d.getUTCDate()).padStart(2,"0");
}

function parseEetMinutes(eet) {
  const s = String(eet || "0000").padStart(4, "0");
  return parseInt(s.slice(0,2),10)*60 + parseInt(s.slice(2,4),10);
}

function estimateEet(dep, arr, speedToken) {
  const a = AIRPORTS[dep], b = AIRPORTS[arr];
  if (!a || !b) return null;
  const nm = haversineNm(a.lat, a.lon, b.lat, b.lon);
  let kt = 450;
  const m = String(speedToken||"").match(/^[NKM]?(\d{3,4})$/i);
  if (m) kt = parseInt(m[1], 10);
  if (String(speedToken).toUpperCase().startsWith("K")) kt = Math.round(kt / 1.852);
  const min = Math.max(15, Math.round((nm / Math.max(kt, 80)) * 60) + 10);
  const hh = String(Math.floor(min/60)).padStart(2,"0");
  const mm = String(min%60).padStart(2,"0");
  return { nm: Math.round(nm), eet: hh+mm, min };
}

function buildIcaoFplText(data) {
  const {
    ftype, rules, acft, wake, dep, arr, altn1, altn2,
    eobt, speed, level, eet, route, other
  } = data;
  const callsign = (data.callsign || acft || "CALLSIGN").toUpperCase().replace(/\s+/g,"");
  // Simplified ICAO FPL single-line style (not full AFTN format)
  const item15 = `${speed}${level} ${route || "DCT"}`;
  const item16 = `${arr}${eet}` + (altn1 ? ` ${altn1}` : "") + (altn2 ? ` ${altn2}` : "");
  const item18 = (other || "").includes("DOF/") ? other : `${other || ""} DOF/${defaultDof()}`.trim();
  return [
    `(FPL-${callsign}-${rules}${ftype}`,
    `-${acft}/${wake}`,
    `-${dep}${eobt}`,
    `-${item15}`,
    `-${item16}`,
    `-${item18})`
  ].join("\n");
}

async function fplFetchWx(icaos) {
  const unique = [...new Set(icaos.filter(Boolean).map(x => x.toUpperCase()))];
  const results = {};
  await Promise.all(unique.map(async icao => {
    const m = await fetchMetar(icao);
    const t = await fetchTaf(icao);
    const raw = m ? (m.rawOb || m.raw_text || "") : "";
    const rule = flightRuleFromMetar(raw, m);
    const g = goNoGo(m, raw);
    results[icao] = { m, t, raw, rule, g };
  }));
  return results;
}

function renderFplWx(summary, wx) {
  const box = $("#fpl-wx-summary");
  if (!box) return;
  const order = ["DEP", "ARR", "ALTN1", "ALTN2"];
  let html = '<div class="row g-2">';
  for (const role of order) {
    const icao = summary[role];
    if (!icao) continue;
    const w = wx[icao];
    if (!w) continue;
    html += `<div class="col-md-6 col-lg-3"><div class="info-tile fpl-wx-card">
      <div class="d-flex justify-content-between align-items-center">
        <strong>${role} ${icao}</strong>
        <span class="badge gono-${w.g.level.toLowerCase()}">${w.g.label}</span>
      </div>
      <div class="small mt-1"><span class="badge ${w.rule.cls==="vfr"?"bg-success":w.rule.cls==="mvfr"?"bg-primary":w.rule.cls==="ifr"?"bg-danger":"bg-secondary"}">${w.rule.code}</span>
      Wind ${w.m?.wdir??"—"}/${w.m?.wspd??"—"} • Vis ${w.m?.visib??"—"}</div>
      <pre class="raw-text small mt-1 mb-0" style="max-height:72px;overflow:auto">${w.raw || "METAR —"}</pre>
    </div></div>`;
  }
  html += "</div>";
  if (summary.dist) {
    html += `<p class="small text-muted mt-2 mb-0">فاصله تقریبی مسیر بزرگ‌دایره: <strong>${summary.dist.nm} NM</strong> • EET تخمینی: <strong>${summary.dist.eet}</strong></p>`;
  }
  box.innerHTML = html;
}

async function buildFlightPlan(withWx = true) {
  const dep = ($("#fpl-dep")?.value || "").toUpperCase().trim();
  const arr = ($("#fpl-arr")?.value || "").toUpperCase().trim();
  const altn1 = ($("#fpl-altn1")?.value || "").toUpperCase().trim();
  const altn2 = ($("#fpl-altn2")?.value || "").toUpperCase().trim();
  let eobt = ($("#fpl-eobt")?.value || "").trim();
  if (!eobt) { eobt = defaultEobt(); if ($("#fpl-eobt")) $("#fpl-eobt").value = eobt; }
  const speed = ($("#fpl-speed")?.value || "N0450").trim().toUpperCase();
  const level = ($("#fpl-level")?.value || "F360").trim().toUpperCase();
  let eet = ($("#fpl-eet")?.value || "").trim();
  const est = estimateEet(dep, arr, speed);
  if ((!eet || eet === "0130") && est) {
    eet = est.eet;
    if ($("#fpl-eet")) $("#fpl-eet").value = eet;
  }
  const data = {
    ftype: $("#fpl-type")?.value || "S",
    rules: $("#fpl-rules")?.value || "I",
    acft: ($("#fpl-acft")?.value || "A320").toUpperCase().trim(),
    wake: $("#fpl-wake")?.value || "M",
    dep, arr, altn1, altn2, eobt, speed, level, eet,
    route: ($("#fpl-route")?.value || "DCT").trim().toUpperCase(),
    other: ($("#fpl-other")?.value || "").trim().toUpperCase(),
    callsign: ($("#fpl-acft")?.value || "CALLSIGN").toUpperCase().replace(/\s+/g,"")
  };
  const text = buildIcaoFplText(data);
  $("#fpl-output").textContent = text;
  LS.set("atc_fpl_draft", data);

  if (withWx) {
    $("#fpl-wx-summary").innerHTML = '<div class="text-muted small">در حال دریافت هواشناسی مسیر...</div>';
    const wx = await fplFetchWx([dep, arr, altn1, altn2]);
    renderFplWx({ DEP: dep, ARR: arr, ALTN1: altn1, ALTN2: altn2, dist: est }, wx);
    // auto flight rules suggestion from ARR METAR
    const arrWx = wx[arr];
    if (arrWx && ["IFR","LIFR"].includes(arrWx.rule.code) && $("#fpl-rules")) {
      // keep user choice; only annotate in output comment
      $("#fpl-output").textContent = text + `\n- RMK/WX ARR ${arrWx.rule.code} ${arrWx.g.label}`;
    }
  }
  return text;
}

function loadFplDraft() {
  const d = LS.get("atc_fpl_draft", null);
  if (!d) {
    if ($("#fpl-eobt") && !$("#fpl-eobt").value) $("#fpl-eobt").value = defaultEobt();
    if ($("#fpl-other") && (!$("#fpl-other").value || $("#fpl-other").value.endsWith("DOF/"))) {
      $("#fpl-other").value = "PBN/A1B1 DOF/" + defaultDof();
    }
    // prefill dep from current airport
    if ($("#fpl-dep") && state.icao) $("#fpl-dep").value = state.icao;
    return;
  }
  const map = {
    "fpl-type": d.ftype, "fpl-rules": d.rules, "fpl-acft": d.acft, "fpl-wake": d.wake,
    "fpl-dep": d.dep, "fpl-arr": d.arr, "fpl-altn1": d.altn1, "fpl-altn2": d.altn2,
    "fpl-eobt": d.eobt, "fpl-speed": d.speed, "fpl-level": d.level, "fpl-eet": d.eet,
    "fpl-route": d.route, "fpl-other": d.other
  };
  Object.entries(map).forEach(([id, val]) => { if (val != null && $(`#${id}`)) $(`#${id}`).value = val; });
}



/* ---------- SimBrief OFP import ---------- */
let lastSimbriefOfp = null;

function sbVal(obj, path, fallback = "") {
  try {
    return path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj) ?? fallback;
  } catch { return fallback; }
}

function normalizeSbJson(data) {
  // json=v2 may wrap under different roots; accept both
  if (!data) return null;
  if (data.fetch || data.origin || data.general) return data;
  if (data.OFP) return data.OFP;
  if (data.params || data.navlog) return data;
  return data;
}

async function fetchSimbriefOfp({ username, userid }) {
  const client = "ATC-Aviation-Weather-PWA";
  let url;
  if (userid && String(userid).trim()) {
    url = `https://www.simbrief.com/api/xml.fetcher.php?userid=${encodeURIComponent(String(userid).trim())}&json=v2&client=${client}`;
  } else if (username && String(username).trim()) {
    url = `https://www.simbrief.com/api/xml.fetcher.php?username=${encodeURIComponent(String(username).trim())}&json=v2&client=${client}`;
  } else {
    throw new Error("Username یا Pilot ID را وارد کنید");
  }
  // try proxies then direct
  let lastErr;
  for (const build of CORS_PROXIES) {
    try {
      const r = await fetch(build(url), { cache: "no-store" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const text = await r.text();
      let data;
      try { data = JSON.parse(text); } catch {
        throw new Error("پاسخ JSON نبود (احتمالاً کاربر/OFP نامعتبر)");
      }
      if (data.fetch && data.fetch.status && String(data.fetch.status).toLowerCase().includes("error")) {
        throw new Error(data.fetch.status_text || data.fetch.status || "خطای SimBrief");
      }
      // error shapes
      if (data.error || data.STATUS === "Error") {
        throw new Error(data.error || data.message || "خطای SimBrief");
      }
      return normalizeSbJson(data);
    } catch (e) { lastErr = e; }
  }
  try {
    const r = await fetch(url, { cache: "no-store" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    return normalizeSbJson(await r.json());
  } catch (e) {
    throw lastErr || e;
  }
}

function renderSimbriefSummary(ofp) {
  const box = $("#sb-summary");
  if (!box || !ofp) { if (box) box.innerHTML = ""; return; }
  const callsign = sbVal(ofp, "atc.callsign") || sbVal(ofp, "general.icao_airline", "") + sbVal(ofp, "general.flight_number", "");
  const dep = sbVal(ofp, "origin.icao_code") || sbVal(ofp, "origin.icao");
  const arr = sbVal(ofp, "destination.icao_code") || sbVal(ofp, "destination.icao");
  const altn = sbVal(ofp, "alternate.icao_code") || sbVal(ofp, "alternate.icao");
  const acft = sbVal(ofp, "aircraft.icaocode") || sbVal(ofp, "aircraft.icao_code") || sbVal(ofp, "general.aircraft_icao");
  const route = sbVal(ofp, "general.route") || sbVal(ofp, "atc.route");
  const fl = sbVal(ofp, "general.initial_altitude") || sbVal(ofp, "general.cruise_altitude");
  const dist = sbVal(ofp, "general.gc_distance") || sbVal(ofp, "general.air_distance");
  const ete = sbVal(ofp, "times.est_time_enroute") || sbVal(ofp, "times.ete");
  const fuel = sbVal(ofp, "fuel.plan_ramp") || sbVal(ofp, "fuel.total");
  const units = sbVal(ofp, "params.units") || "kgs";
  const out = sbVal(ofp, "times.est_out") || sbVal(ofp, "times.sched_out");
  box.innerHTML = `
    <div class="info-tile">
      <div class="row g-2 small">
        <div class="col-6 col-md-3"><span class="label-sm">Callsign</span><div class="fw-bold">${callsign || "—"}</div></div>
        <div class="col-6 col-md-3"><span class="label-sm">Route</span><div class="fw-bold">${dep || "—"} → ${arr || "—"}</div></div>
        <div class="col-6 col-md-3"><span class="label-sm">Aircraft</span><div>${acft || "—"}</div></div>
        <div class="col-6 col-md-3"><span class="label-sm">ALTN</span><div>${altn || "—"}</div></div>
        <div class="col-6 col-md-3"><span class="label-sm">FL / Cruise</span><div>${fl || "—"}</div></div>
        <div class="col-6 col-md-3"><span class="label-sm">Distance</span><div>${dist ? dist + " NM" : "—"}</div></div>
        <div class="col-6 col-md-3"><span class="label-sm">ETE</span><div>${ete || "—"}</div></div>
        <div class="col-6 col-md-3"><span class="label-sm">Fuel ramp</span><div>${fuel ? fuel + " " + units : "—"}</div></div>
      </div>
      <div class="mt-2"><span class="label-sm">ATC Route</span><pre class="raw-text small mb-0" style="max-height:80px;overflow:auto">${route || "—"}</pre></div>
      <div class="small text-muted mt-1">OUT: ${out || "—"} • منبع: آخرین OFP SimBrief کاربر</div>
    </div>`;
}

function applySimbriefToFpl(ofp) {
  if (!ofp) return;
  const dep = (sbVal(ofp, "origin.icao_code") || sbVal(ofp, "origin.icao") || "").toUpperCase();
  const arr = (sbVal(ofp, "destination.icao_code") || sbVal(ofp, "destination.icao") || "").toUpperCase();
  const altn1 = (sbVal(ofp, "alternate.icao_code") || sbVal(ofp, "alternate.icao") || "").toUpperCase();
  const altn2 = (sbVal(ofp, "alternate2.icao_code") || sbVal(ofp, "takeoff_alternate.icao_code") || "").toUpperCase();
  const acft = (sbVal(ofp, "aircraft.icaocode") || sbVal(ofp, "aircraft.icao_code") || sbVal(ofp, "general.aircraft_icao") || "A320").toUpperCase();
  const route = (sbVal(ofp, "general.route") || sbVal(ofp, "atc.route") || "DCT").toUpperCase();
  const callsign = (sbVal(ofp, "atc.callsign") || "").toUpperCase();
  // cruise level
  let fl = sbVal(ofp, "general.initial_altitude") || sbVal(ofp, "general.cruise_altitude") || "36000";
  fl = String(fl).replace(/[^0-9]/g, "");
  if (fl.length >= 3) {
    const n = parseInt(fl, 10);
    const flNum = n > 1000 ? Math.round(n / 100) : n;
    if ($("#fpl-level")) $("#fpl-level").value = "F" + String(flNum).padStart(3, "0");
  }
  // speed
  let spd = sbVal(ofp, "general.cruise_tas") || sbVal(ofp, "general.avg_tas") || "";
  if (spd) {
    const n = parseInt(String(spd).replace(/\D/g, ""), 10);
    if (!isNaN(n) && $("#fpl-speed")) $("#fpl-speed").value = "N" + String(n).padStart(4, "0");
  }
  // EET from times.est_time_enroute like "01:25" or seconds
  let eet = sbVal(ofp, "times.est_time_enroute") || sbVal(ofp, "times.ete") || "";
  if (eet && String(eet).includes(":")) {
    const parts = String(eet).split(":");
    if ($("#fpl-eet")) $("#fpl-eet").value = parts[0].padStart(2,"0") + (parts[1]||"00").padStart(2,"0");
  } else if (/^\d+$/.test(String(eet))) {
    const sec = parseInt(eet, 10);
    const min = Math.round(sec / 60);
    if ($("#fpl-eet")) $("#fpl-eet").value = String(Math.floor(min/60)).padStart(2,"0") + String(min%60).padStart(2,"0");
  }
  // EOBT from sched_out / est_out HHMM
  let out = sbVal(ofp, "times.sched_out") || sbVal(ofp, "times.est_out") || "";
  if (out) {
    const m = String(out).match(/(\d{2}):?(\d{2})/);
    if (m && $("#fpl-eobt")) $("#fpl-eobt").value = m[1] + m[2];
  }
  // wake from aircraft
  const wakeMap = { L: "L", M: "M", H: "H", J: "J" };
  const w = (sbVal(ofp, "aircraft.wakecategory") || sbVal(ofp, "aircraft.wake_category") || "M").toUpperCase().charAt(0);
  if ($("#fpl-wake") && wakeMap[w]) $("#fpl-wake").value = wakeMap[w];

  if ($("#fpl-dep") && dep) $("#fpl-dep").value = dep;
  if ($("#fpl-arr") && arr) $("#fpl-arr").value = arr;
  if ($("#fpl-altn1") && altn1) $("#fpl-altn1").value = altn1;
  if ($("#fpl-altn2") && altn2) $("#fpl-altn2").value = altn2;
  if ($("#fpl-acft") && acft) $("#fpl-acft").value = acft;
  if ($("#fpl-route") && route) $("#fpl-route").value = route;
  // Item 18 extras
  const dof = defaultDof();
  const pbn = sbVal(ofp, "general.pbn") || "A1B1";
  const oth = `PBN/${pbn} DOF/${dof}` + (callsign ? ` ORGN/${callsign}` : "");
  if ($("#fpl-other")) $("#fpl-other").value = oth;
  if ($("#fpl-rules")) $("#fpl-rules").value = "I";
  if ($("#fpl-type")) $("#fpl-type").value = "S";

  // stash callsign for FPL text
  lastSimbriefOfp = ofp;
  lastSimbriefOfp._callsign = callsign || acft;
  // fuel from OFP
  const fuel = sbVal(ofp, "fuel.enroute_burn") || sbVal(ofp, "fuel.plan_ramp") || sbVal(ofp, "fuel.trip");
  if (fuel && $("#fpl-fuel-trip")) $("#fpl-fuel-trip").value = String(fuel).replace(/[^0-9.]/g,"");
  renderNavlogFromOfp(ofp);
  calcFuelPlan();
}

async function onSimbriefFetch() {
  const username = $("#sb-username")?.value?.trim();
  const userid = $("#sb-userid")?.value?.trim();
  const st = $("#sb-status");
  const applyBtn = $("#btn-sb-apply");
  if (st) st.textContent = "در حال دریافت OFP از SimBrief...";
  if (applyBtn) applyBtn.disabled = true;
  try {
    LS.set("atc_sb_user", { username: username || "", userid: userid || "" });
    const ofp = await fetchSimbriefOfp({ username, userid });
    lastSimbriefOfp = ofp;
    renderSimbriefSummary(ofp);
    if (st) st.textContent = "OFP دریافت شد — روی «اعمال روی FPL» بزنید.";
    if (applyBtn) applyBtn.disabled = false;
  } catch (e) {
    lastSimbriefOfp = null;
    renderSimbriefSummary(null);
    if (st) st.textContent = "خطا: " + (e.message || e) + " — مطمئن شوید در SimBrief پلن ساخته‌اید و Username/ID درست است.";
  }
}

function onSimbriefApply() {
  if (!lastSimbriefOfp) return;
  applySimbriefToFpl(lastSimbriefOfp);
  // override callsign in build
  const cs = lastSimbriefOfp._callsign;
  buildFlightPlan(true).then(() => {
    if (cs && $("#fpl-output")) {
      let t = $("#fpl-output").textContent || "";
      // replace first callsign segment FPL-XXXX-
      t = t.replace(/^\(FPL-[^-]+-/, `(FPL-${cs}-`);
      $("#fpl-output").textContent = t + "\n- RMK/SIMBRIEF OFP IMPORTED";
    }
    if ($("#sb-status")) $("#sb-status").textContent = "فیلدهای FPL از SimBrief پر شد و متن ساخته شد.";
  });
}



/* ========== Feature pack 10 ========== */
let radarLayer = null;
let radarOn = false;
let lastRuleByIcao = LS.get("atc_last_rule", {});

function formatHHMM(mins) {
  mins = ((mins % (24*60)) + (24*60)) % (24*60);
  return String(Math.floor(mins/60)).padStart(2,"0") + String(mins%60).padStart(2,"0");
}
function parseHHMM(s) {
  s = String(s||"").replace(/\D/g,"").padStart(4,"0").slice(-4);
  return parseInt(s.slice(0,2),10)*60 + parseInt(s.slice(2,4),10);
}

function updateSlotTimes() {
  const ctot = $("#fpl-ctot")?.value?.trim();
  const taxi = parseInt($("#fpl-taxi")?.value || "15", 10) || 15;
  const el = $("#fpl-slot-times");
  if (!el) return;
  if (!ctot || ctot.length < 4) { el.textContent = "TOBT / TSAT / TTOT — (CTOT وارد کنید)"; return; }
  const c = parseHHMM(ctot);
  // Educational approximation: TTOT ≈ CTOT, TSAT ≈ CTOT - taxi, TOBT ≈ TSAT - 5
  const ttot = c;
  const tsat = c - taxi;
  const tobt = tsat - 5;
  el.textContent = `TOBT ${formatHHMM(tobt)} · TSAT ${formatHHMM(tsat)} · TTOT ${formatHHMM(ttot)} (آموزشی)`;
}

function calcFuelPlan() {
  const trip = parseFloat($("#fpl-fuel-trip")?.value || "");
  const contPct = parseFloat($("#fpl-fuel-cont")?.value || "5") || 5;
  const frMin = parseFloat($("#fpl-fuel-fr")?.value || "30") || 30;
  const el = $("#fpl-fuel-result");
  if (!el) return;
  if (!trip || isNaN(trip)) {
    el.textContent = "سوخت Trip را دستی وارد کنید یا از SimBrief بگیرید.";
    return;
  }
  // rough burn rate for FR: assume trip covers EET; FR ≈ (trip/eetMin)*frMin
  let eetMin = parseEetMinutes($("#fpl-eet")?.value || "0130") || 90;
  const burnPerMin = trip / Math.max(eetMin, 1);
  const contingency = trip * (contPct/100);
  const finalRes = burnPerMin * frMin;
  // alternate fuel rough 30% of trip or min
  const altnFuel = Math.max(trip * 0.25, burnPerMin * 30);
  const taxi = burnPerMin * (parseInt($("#fpl-taxi")?.value||"15",10)||15) * 0.4;
  const total = trip + contingency + altnFuel + finalRes + taxi;
  el.innerHTML = `<strong>Fuel plan (ساده/آموزشی)</strong><br>
    Trip: ${trip.toFixed(0)} · Cont ${contPct}%: ${contingency.toFixed(0)} · ALTN≈ ${altnFuel.toFixed(0)} · FR(${frMin}m): ${finalRes.toFixed(0)} · Taxi≈ ${taxi.toFixed(0)}<br>
    <span class="fw-bold">TOTAL BLOCK ≈ ${total.toFixed(0)}</span> <span class="text-muted">(واحد همان Trip)</span>`;
}

function renderNavlogFromOfp(ofp) {
  const box = $("#fpl-navlog");
  if (!box) return;
  if (!ofp) { box.innerHTML = ""; return; }
  let fixes = ofp.navlog?.fix || ofp.navlog || [];
  if (!Array.isArray(fixes)) fixes = [];
  if (!fixes.length) {
    box.innerHTML = `<div class="alert alert-secondary small mb-0">Navlog در OFP نبود یا خالی است.</div>`;
    return;
  }
  const rows = fixes.slice(0, 40).map((f, i) => {
    const ident = f.ident || f.name || f.fix_ident || ("WPT"+(i+1));
    const fl = f.altitude_feet || f.altitude || f.flightlevel || "—";
    const wind = (f.wind_dir != null ? f.wind_dir : (f.wind_direction||"—")) + "/" + (f.wind_spd != null ? f.wind_spd : (f.wind_speed||"—"));
    const fuel = f.fuel_plan_onboard || f.fuel_onboard || f.fuel || "—";
    const time = f.time_total || f.ete || f.time_leg || "—";
    const leg = f.distance || f.leg_distance || f.dtg || "";
    return `<tr><td>${i+1}</td><td>${ident}</td><td>${fl}</td><td>${wind}</td><td>${leg}</td><td>${time}</td><td>${fuel}</td></tr>`;
  }).join("");
  box.innerHTML = `<h6 class="label-sm">NAVLOG (SimBrief)</h6>
    <div class="table-responsive"><table class="table table-sm table-striped"><thead><tr>
      <th>#</th><th>FIX</th><th>ALT/FL</th><th>WIND</th><th>DIST</th><th>TIME</th><th>FUEL</th>
    </tr></thead><tbody>${rows}</tbody></table></div>`;
}

function openSimbriefDispatch() {
  const dep = ($("#fpl-dep")?.value || state.icao || "OIII").toUpperCase();
  const arr = ($("#fpl-arr")?.value || "OIMM").toUpperCase();
  const acft = ($("#fpl-acft")?.value || "A320").toUpperCase();
  // Public dispatch URL with query params (SimBrief accepts orig/dest)
  const url = `https://www.simbrief.com/system/dispatch.php?orig=${encodeURIComponent(dep)}&dest=${encodeURIComponent(arr)}&type=${encodeURIComponent(acft)}`;
  window.open(url, "_blank", "noopener");
}

async function suggestSmartAltn() {
  const dep = ($("#fpl-dep")?.value || "").toUpperCase();
  const arr = ($("#fpl-arr")?.value || "").toUpperCase();
  const arrAp = AIRPORTS[arr];
  if (!arrAp) { alert("مقصد باید از لیست شناخته‌شده باشد"); return; }
  const candidates = Object.values(AIRPORTS).filter(a => a.icao !== arr && a.icao !== dep && a.type === (arrAp.type || "domestic"));
  const scored = [];
  for (const a of candidates) {
    const nm = haversineNm(arrAp.lat, arrAp.lon, a.lat, a.lon);
    if (nm < 40 || nm > 350) continue;
    scored.push({ a, nm });
  }
  scored.sort((x,y) => x.nm - y.nm);
  const top = scored.slice(0, 6);
  if (!top.length) { alert("جایگزین مناسبی یافت نشد"); return; }
  // fetch wx in parallel
  const wx = await Promise.all(top.map(t => fetchMetar(t.a.icao)));
  const ranked = top.map((t, i) => {
    const m = wx[i];
    const raw = m ? (m.rawOb || "") : "";
    const rule = flightRuleFromMetar(raw, m);
    const g = goNoGo(m, raw);
    let score = t.nm;
    if (rule.code === "VFR") score -= 30;
    if (rule.code === "MVFR") score -= 10;
    if (rule.code === "IFR") score += 40;
    if (rule.code === "LIFR") score += 80;
    if (g.level === "NOGO") score += 100;
    return { ...t, rule, g, score, raw };
  }).sort((x,y) => x.score - y.score);
  const best = ranked[0];
  const second = ranked[1];
  if ($("#fpl-altn1") && best) $("#fpl-altn1").value = best.a.icao;
  if ($("#fpl-altn2") && second) $("#fpl-altn2").value = second.a.icao;
  const lines = ranked.slice(0,4).map(r => `${r.a.icao} ${Math.round(r.nm)}NM ${r.rule.code} ${r.g.label}`).join(" · ");
  alert("پیشنهاد ALTN:\n" + lines + "\n\nALTN1/2 پر شد.");
}

function getDrafts() { return LS.get("atc_fpl_drafts", {}); }
function refreshDraftList() {
  const sel = $("#fpl-draft-list");
  if (!sel) return;
  const drafts = getDrafts();
  const names = Object.keys(drafts);
  sel.innerHTML = `<option value="">پیش‌نویس‌ها (${names.length})...</option>` + names.map(n => `<option value="${n}">${n}</option>`).join("");
}
function saveDraft() {
  const name = ($("#fpl-draft-name")?.value || "").trim() || `draft-${Date.now()}`;
  const data = {
    ftype: $("#fpl-type")?.value, rules: $("#fpl-rules")?.value, acft: $("#fpl-acft")?.value, wake: $("#fpl-wake")?.value,
    dep: $("#fpl-dep")?.value, arr: $("#fpl-arr")?.value, altn1: $("#fpl-altn1")?.value, altn2: $("#fpl-altn2")?.value,
    eobt: $("#fpl-eobt")?.value, speed: $("#fpl-speed")?.value, level: $("#fpl-level")?.value, eet: $("#fpl-eet")?.value,
    route: $("#fpl-route")?.value, other: $("#fpl-other")?.value,
    fuelTrip: $("#fpl-fuel-trip")?.value, cont: $("#fpl-fuel-cont")?.value, fr: $("#fpl-fuel-fr")?.value,
    ctot: $("#fpl-ctot")?.value, taxi: $("#fpl-taxi")?.value,
    output: $("#fpl-output")?.textContent || ""
  };
  const all = getDrafts();
  all[name] = data;
  LS.set("atc_fpl_drafts", all);
  if ($("#fpl-draft-name")) $("#fpl-draft-name").value = name;
  refreshDraftList();
  alert("ذخیره شد: " + name);
}
function loadDraft() {
  const name = $("#fpl-draft-list")?.value;
  if (!name) return;
  const d = getDrafts()[name];
  if (!d) return;
  const map = {
    "fpl-type": d.ftype, "fpl-rules": d.rules, "fpl-acft": d.acft, "fpl-wake": d.wake,
    "fpl-dep": d.dep, "fpl-arr": d.arr, "fpl-altn1": d.altn1, "fpl-altn2": d.altn2,
    "fpl-eobt": d.eobt, "fpl-speed": d.speed, "fpl-level": d.level, "fpl-eet": d.eet,
    "fpl-route": d.route, "fpl-other": d.other, "fpl-fuel-trip": d.fuelTrip,
    "fpl-fuel-cont": d.cont, "fpl-fuel-fr": d.fr, "fpl-ctot": d.ctot, "fpl-taxi": d.taxi
  };
  Object.entries(map).forEach(([id,v]) => { if (v != null && $(`#${id}`)) $(`#${id}`).value = v; });
  if (d.output && $("#fpl-output")) $("#fpl-output").textContent = d.output;
  updateSlotTimes(); calcFuelPlan();
}
function deleteDraft() {
  const name = $("#fpl-draft-list")?.value;
  if (!name) return;
  const all = getDrafts();
  delete all[name];
  LS.set("atc_fpl_drafts", all);
  refreshDraftList();
}

function downloadText(filename, text) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

function exportPln() {
  const dep = ($("#fpl-dep")?.value||"OIII").toUpperCase();
  const arr = ($("#fpl-arr")?.value||"OIMM").toUpperCase();
  const route = ($("#fpl-route")?.value||"DCT").toUpperCase();
  const a = AIRPORTS[dep] || { lat: 0, lon: 0, nameEn: dep };
  const b = AIRPORTS[arr] || { lat: 0, lon: 0, nameEn: arr };
  // Minimal MSFS PLN-like
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<SimBase.Document Type="AceXML" version="1,0">
  <FlightPlan.FlightPlan>
    <Title>${dep} to ${arr}</Title>
    <FPType>IFR</FPType>
    <RouteType>Direct</RouteType>
    <CruisingAlt>${($("#fpl-level")?.value||"F360").replace(/\D/g,"")+"00"}</CruisingAlt>
    <DepartureID>${dep}</DepartureID>
    <DestinationID>${arr}</DestinationID>
    <Descr>${route}</Descr>
    <AppVersion><AppVersionMajor>11</AppVersionMajor></AppVersion>
    <ATCWaypoint id="${dep}"><ATCWaypointType>Airport</ATCWaypointType><WorldPosition>${a.lat},${a.lon},+000000.00</WorldPosition></ATCWaypoint>
    <ATCWaypoint id="${arr}"><ATCWaypointType>Airport</ATCWaypointType><WorldPosition>${b.lat},${b.lon},+000000.00</WorldPosition></ATCWaypoint>
  </FlightPlan.FlightPlan>
</SimBase.Document>`;
  downloadText(`${dep}${arr}.pln`, xml);
}

function exportFms() {
  const dep = ($("#fpl-dep")?.value||"OIII").toUpperCase();
  const arr = ($("#fpl-arr")?.value||"OIMM").toUpperCase();
  const a = AIRPORTS[dep] || { lat: 0, lon: 0 };
  const b = AIRPORTS[arr] || { lat: 0, lon: 0 };
  const fl = ($("#fpl-level")?.value||"F360").replace(/\D/g,"") || "360";
  const lines = [
    "I",
    "3 version",
    "1",
    "2",
    `1 ${dep} ADEP ${a.lat.toFixed(6)} ${a.lon.toFixed(6)}`,
    `1 ${arr} ADES ${b.lat.toFixed(6)} ${b.lon.toFixed(6)} ${fl}`
  ];
  downloadText(`${dep}${arr}.fms`, lines.join("\n"));
}

function exportFgfp() {
  const dep = ($("#fpl-dep")?.value||"OIII").toUpperCase();
  const arr = ($("#fpl-arr")?.value||"OIMM").toUpperCase();
  const route = ($("#fpl-route")?.value||"DCT").toUpperCase();
  const text = `# FlightGear flightplan\n${dep}\n${route}\n${arr}\n`;
  downloadText(`${dep}${arr}.fgfp`, text);
}

async function loadNotams() {
  const box = $("#notam-list");
  if (!box) return;
  const icao = state.icao;
  box.innerHTML = "در حال بررسی منابع NOTAM...";
  const link = $("#notam-faa-link");
  if (link) link.href = `https://notams.aim.faa.gov/notamSearch/nsapp.html#/search?designators=${icao}`;
  // Try aviationweather G-AIRMET / not really full NOTAM; provide practical links + any cache
  try {
    // Some deployments expose notam via AWC - often blocked; show guidance
    box.innerHTML = `
      <div class="alert alert-info">
        <strong>${icao}</strong> — API عمومی پایدار NOTAM برای مرورگر محدود است.
        <ul class="mb-0 mt-2">
          <li>برای ایران: منابع رسمی شرکت فرودگاه‌ها / AIS</li>
          <li>بین‌المللی: FAA DINS / Eurocontrol NOP</li>
          <li>از لینک‌های زیر برای جستجوی ${icao} استفاده کنید</li>
        </ul>
      </div>
      <div class="info-tile small">
        این پنل برای اتصال بعدی به منبع رسمی آماده است. فعلاً لینک مستقیم جستجو ارائه می‌شود.
      </div>`;
  } catch {
    box.textContent = "NOTAM در دسترس نیست";
  }
}

async function toggleRadar() {
  if (typeof L === "undefined" || !state.map) { alert("ابتدا پنل MAP را باز کنید"); return; }
  const st = $("#radar-status");
  if (radarOn && radarLayer) {
    state.map.removeLayer(radarLayer);
    radarLayer = null; radarOn = false;
    if (st) st.textContent = "خاموش";
    return;
  }
  try {
    if (st) st.textContent = "بارگذاری...";
    const frames = await (await fetch("https://api.rainviewer.com/public/weather-maps.json")).json();
    const host = frames.host;
    const path = frames.radar?.past?.slice(-1)[0]?.path || frames.radar?.nowcast?.[0]?.path;
    if (!path) throw new Error("frame نیست");
    const url = host + path + "/256/{z}/{x}/{y}/2/1_1.png";
    radarLayer = L.tileLayer(url, { opacity: 0.6, zIndex: 10 });
    radarLayer.addTo(state.map);
    radarOn = true;
    if (st) st.textContent = "روشن";
  } catch (e) {
    if (st) st.textContent = "خطا رادار";
    alert("رادار RainViewer در دسترس نیست: " + (e.message||e));
  }
}

function showSpeciToast(msg) {
  const el = $("#speci-toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("d-none");
  setTimeout(() => el.classList.add("d-none"), 8000);
}

function checkSpeciAlert(icao, rule) {
  const prev = lastRuleByIcao[icao];
  lastRuleByIcao[icao] = rule.code;
  LS.set("atc_last_rule", lastRuleByIcao);
  const rank = { VFR: 0, MVFR: 1, IFR: 2, LIFR: 3 };
  if (prev && rank[rule.code] != null && rank[prev] != null && rank[rule.code] > rank[prev]) {
    showSpeciToast(`⚠ SPECI/تغییر: ${icao} از ${prev} به ${rule.code}`);
    if (state.notifyEnabled && Notification.permission === "granted") {
      new Notification(`ATC ${icao}`, { body: `${prev} → ${rule.code}`, icon: "./icon-192.png" });
    }
  }
}


function showPanel(name) {
  $all(".panel").forEach(p => p.classList.add("d-none"));
  $all(".nav-item").forEach(n => n.classList.remove("active"));
  const search = document.querySelector(".search-card");
  const gono = $("#gono-strip");

  if (name === "home" || !name) {
    $("#airport-summary")?.classList.remove("d-none");
    $("#feature-cards")?.classList.remove("d-none");
    search?.classList.remove("d-none");
    gono?.classList.remove("d-none");
    $all(".nav-item").find(n => n.dataset.panel === "home")?.classList.add("active");
    return;
  }

  search?.classList.add("d-none");
  gono?.classList.add("d-none");
  $("#airport-summary")?.classList.add("d-none");
  $("#feature-cards")?.classList.add("d-none");
  const panel = $(`#panel-${name}`);
  if (panel) panel.classList.remove("d-none");
  $all(".nav-item").find(n => n.dataset.panel === name)?.classList.add("active");

  const ap = AIRPORTS[state.icao] || { lat: 35.4, lon: 51.2, elev: 0, icao: state.icao, nameEn: state.icao };
  if (name === "board") loadBoard();
  if (name === "wind") renderWinds(ap);
  if (name === "cloud") renderCloud(ap);
  if (name === "sigmet") loadSigmet();
  if (name === "map") initMap(ap);
  if (name === "trend") drawTrend();
  if (name === "print") buildPrint();
  if (name === "fpl") {
    loadFplDraft();
    refreshDraftList();
    updateSlotTimes();
    calcFuelPlan();
    const u = LS.get("atc_sb_user", {});
    if ($("#sb-username") && u.username) $("#sb-username").value = u.username;
    if ($("#sb-userid") && u.userid) $("#sb-userid").value = u.userid;
    if (lastSimbriefOfp) renderNavlogFromOfp(lastSimbriefOfp);
  }
  if (name === "notam") loadNotams();
}

function maybeNotify(rule, ap) {
  if (!state.notifyEnabled || !("Notification" in window)) return;
  if (Notification.permission !== "granted") return;
  if (["IFR", "LIFR"].includes(rule.code)) {
    new Notification(`ATC Weather ${ap.icao}`, { body: `${rule.code} — شرایط کاهش‌یافته`, icon: "./icon-192.png" });
  }
}

function initFlButtons() {
  const box = $("#fl-buttons");
  if (!box) return;
  box.innerHTML = "";
  FL_LEVELS.forEach(fl => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn btn-sm btn-outline-secondary";
    b.textContent = `FL${String(fl).padStart(3,"0")}`;
    b.addEventListener("click", () => { $("#fl-input").value = fl; renderWinds(AIRPORTS[state.icao]||{lat:35.4,lon:51.2}); });
    box.appendChild(b);
  });
}

function bindEvents() {
  $("#btn-search")?.addEventListener("click", () => {
    const q = $("#search-input").value.trim().toUpperCase();
    if (!q) return;
    const found = Object.values(AIRPORTS).find(a => a.icao === q || a.iata === q || a.nameFa.includes(q) || a.nameEn.toUpperCase().includes(q));
    if (found) setAirport(found.icao);
    else if (/^[A-Z]{4}$/.test(q)) setAirport(q);
    else alert("فرودگاه یافت نشد");
  });
  $("#search-input")?.addEventListener("keydown", e => { if (e.key === "Enter") $("#btn-search").click(); });
  $all(".filter-btn").forEach(btn => btn.addEventListener("click", () => {
    $all(".filter-btn").forEach(b => { b.classList.remove("active","btn-primary"); b.classList.add("btn-outline-primary"); });
    btn.classList.add("active","btn-primary"); btn.classList.remove("btn-outline-primary");
    state.filter = btn.dataset.filter; renderQuickAirports();
  }));
  $("#btn-refresh")?.addEventListener("click", () => setAirport(state.icao));
  $("#btn-theme")?.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
  $("#btn-lang")?.addEventListener("click", () => applyLang(state.lang === "fa" ? "en" : "fa"));
  $("#btn-fav")?.addEventListener("click", () => toggleFav(state.icao));
  $("#btn-share")?.addEventListener("click", async () => {
    const url = location.origin + location.pathname + `?icao=${state.icao}`;
    try {
      if (navigator.share) await navigator.share({ title: "ATC Weather", url });
      else { await navigator.clipboard.writeText(url); alert("لینک کپی شد:\n" + url); }
    } catch {}
  });
  $("#local-notes")?.addEventListener("change", () => {
    const notes = LS.get("atc_notes", {});
    notes[state.icao] = $("#local-notes").value;
    LS.set("atc_notes", notes);
  });
  $("#rwy-input")?.addEventListener("input", () => updateCrosswind(state.metar, AIRPORTS[state.icao]||{}));
  $all(".feature-card").forEach(c => c.addEventListener("click", () => showPanel(c.dataset.panel)));
  $all(".nav-item").forEach(n => n.addEventListener("click", () => showPanel(n.dataset.panel === "home" ? "home" : n.dataset.panel)));
  $all(".btn-back").forEach(b => b.addEventListener("click", () => showPanel("home")));
  $("#btn-fl-search")?.addEventListener("click", () => renderWinds(AIRPORTS[state.icao]||{lat:35.4,lon:51.2}));
  $("#link-decoded")?.addEventListener("click", e => { e.preventDefault(); showPanel("metar"); });
  $("#btn-compare")?.addEventListener("click", runCompare);
  $("#btn-route")?.addEventListener("click", runRoute);
  $("#board-filter")?.addEventListener("change", loadBoard);
  $("#btn-print")?.addEventListener("click", () => { buildPrint(); window.print(); });
  $("#btn-sb-fetch")?.addEventListener("click", onSimbriefFetch);
  $("#btn-sb-open")?.addEventListener("click", openSimbriefDispatch);
  $("#btn-fpl-altn")?.addEventListener("click", suggestSmartAltn);
  $("#btn-fpl-save")?.addEventListener("click", saveDraft);
  $("#btn-fpl-load")?.addEventListener("click", loadDraft);
  $("#btn-fpl-del")?.addEventListener("click", deleteDraft);
  $("#btn-exp-pln")?.addEventListener("click", exportPln);
  $("#btn-exp-fms")?.addEventListener("click", exportFms);
  $("#btn-exp-fgfp")?.addEventListener("click", exportFgfp);
  $("#btn-radar-toggle")?.addEventListener("click", toggleRadar);
  $("#fpl-ctot")?.addEventListener("input", updateSlotTimes);
  $("#fpl-taxi")?.addEventListener("input", updateSlotTimes);
  $("#fpl-fuel-trip")?.addEventListener("input", calcFuelPlan);
  $("#fpl-fuel-cont")?.addEventListener("input", calcFuelPlan);
  $("#fpl-fuel-fr")?.addEventListener("input", calcFuelPlan);
  $("#fpl-eet")?.addEventListener("input", calcFuelPlan);
  $("#btn-sb-apply")?.addEventListener("click", onSimbriefApply);
  $("#btn-fpl-build")?.addEventListener("click", () => buildFlightPlan(true));
  $("#btn-fpl-wx")?.addEventListener("click", () => buildFlightPlan(true));
  $("#btn-fpl-copy")?.addEventListener("click", async () => {
    const t = $("#fpl-output")?.textContent || "";
    try { await navigator.clipboard.writeText(t); alert("FPL کپی شد"); } catch { alert(t); }
  });
  $("#btn-fpl-print")?.addEventListener("click", () => {
    const t = $("#fpl-output")?.textContent || "";
    const w = window.open("", "_blank");
    if (!w) return;
    w.document.write(`<pre style="font-family:monospace;padding:16px">${t.replace(/</g,"&lt;")}</pre>`);
    w.document.close(); w.print();
  });


  // Optional notifications
  if ("Notification" in window && Notification.permission === "default") {
    // soft: user can enable later; request once after interaction
    document.body.addEventListener("click", function once() {
      Notification.requestPermission().then(p => { state.notifyEnabled = p === "granted"; });
      document.body.removeEventListener("click", once);
    }, { once: true });
  } else if ("Notification" in window && Notification.permission === "granted") {
    state.notifyEnabled = true;
  }
}

function registerSW() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}



/* ---------- PWA Install ---------- */
let deferredInstallPrompt = null;

function setupPwaInstall() {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    $("#btn-install")?.classList.remove("d-none");
    $("#btn-install-main")?.classList.remove("d-none");
  });
  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    $("#btn-install")?.classList.add("d-none");
    showSpeciToast?.("✓ اپ ATC Weather نصب شد");
  });
  async function triggerInstall() {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      if (choice.outcome === "accepted") $("#btn-install")?.classList.add("d-none");
      return;
    }
    // iOS / unsupported: scroll to guide
    const el = document.getElementById("app-download");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    alert(isIOS
      ? "در Safari: دکمه Share → Add to Home Screen"
      : "از منوی مرورگر گزینه Install app / Add to Home screen را بزنید");
  }
  $("#btn-install")?.addEventListener("click", triggerInstall);
  $("#btn-install-main")?.addEventListener("click", triggerInstall);
  $("#btn-share-app")?.addEventListener("click", async () => {
    const url = location.href.split("#")[0];
    try {
      if (navigator.share) await navigator.share({ title: "ATC Weather", url });
      else { await navigator.clipboard.writeText(url); alert("لینک اپ کپی شد"); }
    } catch {}
  });

  // deep link panel from query
  const panel = new URLSearchParams(location.search).get("panel");
  if (panel) setTimeout(() => showPanel(panel), 600);
}

document.addEventListener("DOMContentLoaded", () => {
  setupPwaInstall();
  applyTheme(LS.get("atc_theme", "light"));
  applyLang(LS.get("atc_lang", "fa"));
  bindEvents();
  initFlButtons();
  renderQuickAirports();
  renderFavs();
  const params = new URLSearchParams(location.search);
  const start = params.get("icao") || LS.get("atc_icao", "OIIE");
  setAirport(typeof start === "string" ? start : "OIIE");
  registerSW();
  setInterval(() => { updateDataAge(); if (document.visibilityState === "visible") setAirport(state.icao); }, 5 * 60 * 1000);
});
