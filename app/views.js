// Views for Indonesia in Numbers — hash-routed pages, all rendered from data.js.
// Routes: #/ (Overview) · #/provinces · #/province/<slug> · #/economy · #/people
//         #/compare · #/sources

import { COUNTRY, POPULATION_SERIES, GDP_SERIES, GDP_SHARE_2024, AGE_STRUCTURE_2024, ISLANDS, PROVINCES, SOURCES, provinceBySlug, densityOf } from "./data.js";
import { hbars, columns, shareBars, fmt } from "./charts.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function kpi(value, label, sub) {
  return `<div class="kpi"><div class="v">${value}</div><div class="k">${label}</div><div class="s">${sub}</div></div>`;
}

function srcLine(text) {
  return `<p class="src">Source: ${text}</p>`;
}

function topProvinces(n) {
  return [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, n);
}

function provinceLink(p) {
  return `<a href="#/province/${p.slug}">${esc(p.name)}</a>`;
}

/* ---------------- Overview ---------------- */
function viewOverview() {
  const top = topProvinces(8);
  const maxPop = top[0].pop;
  return `
  <section class="hero">
    <p class="tagline">Statistics Indonesia · BPS data, explained</p>
    <h1>Indonesia in Numbers</h1>
    <p class="lede">The fourth most populous country on Earth, spread over 17,508 islands and
    38 provinces. Every figure on this site comes from official statistics — with its source
    and year shown — and every chart is drawn from data bundled with the site, so it works
    fully offline.</p>
    <div class="hero-stats">
      <div class="hero-stat"><div class="v">${COUNTRY.population2024} million</div><div class="k">people · 2024</div></div>
      <div class="hero-stat"><div class="v">${COUNTRY.provinces} provinces</div><div class="k">5 new Papua provinces since 2022</div></div>
      <div class="hero-stat"><div class="v">Rp ${fmt(COUNTRY.gdp2024RpT, 0)} trillion</div><div class="k">GDP · 2024</div></div>
      <div class="hero-stat"><div class="v">+${COUNTRY.growth2024}%</div><div class="k">economic growth · 2024</div></div>
    </div>
  </section>

  <div class="kpis">
    ${kpi("281.6m", "Population", "BPS mid-2024 estimate; 284.7m in SUPAS 2025")}
    ${kpi("5.11%", "Growth 2025", "BPS, 5 Feb 2026 — up from 5.03% in 2024")}
    ${kpi("Rp 78.62m", "GDP per capita", "US$ 4,960.33 · BPS 2024")}
    ${kpi("8.57%", "Poverty rate", "BPS, September 2024 — down from 9.36% in 2023")}
  </div>

  <div class="grid2">
    <section class="card">
      <h2>Where Indonesians live</h2>
      <p class="muted">More than half the country lives on Java, an island smaller than Sumatra.
      Pick a province to see its full profile.</p>
      ${hbars(
        ISLANDS.map((i) => ({ label: i.island, value: i.share, cls: i.island === "Java" ? "amber" : "" })),
        100,
        (v) => fmt(v, 1) + "%",
      )}
      ${srcLine("BPS provincial population estimates, mid-2024. Shares of the national total.")}
      <p><a class="btn" href="#/provinces">Browse all 38 provinces →</a></p>
    </section>
    <section class="card">
      <h2>Population, 2015–2025</h2>
      <p class="muted">Growth has slowed from about 1.2% a year to under 1% — the demographic
      transition in one picture.</p>
      ${columns(
        POPULATION_SERIES.map((d) => ({ label: String(d.year).slice(2), value: d.pop, cls: d.year === 2024 ? "amber" : "" })),
        (v) => fmt(v, 0) + "m",
        { max: 300 },
      )}
      ${srcLine("BPS mid-year estimates 2015–2024; 2025 from SUPAS 2025.")}
      <p><a class="btn ghost" href="#/people">People &amp; age structure →</a></p>
    </section>
  </div>

  <section class="card">
    <h2>Biggest provinces by population</h2>
    ${hbars(top.map((p) => ({ label: p.name, value: p.pop })), maxPop, (v) => fmt(v, 2) + "m")}
    ${srcLine("BPS mid-2024 estimates, rounded. West Java alone holds more people than most countries.")}
    <p><a class="btn" href="#/economy">The economy in charts →</a>
    <a class="btn ghost" href="#/compare">Compare two provinces →</a></p>
  </section>

  <section class="card">
    <h2>At a glance</h2>
    <ul class="factlist">
      <li><span>Capital</span><span>Jakarta</span></li>
      <li><span>Independence</span><span>17 August 1945</span></li>
      <li><span>Land area</span><span>1,904,569 km²</span></li>
      <li><span>Population density</span><span>147 people / km² (2024)</span></li>
      <li><span>Urban share</span><span>58.8% (UN, 2024)</span></li>
      <li><span>Median age</span><span>30.1 years (UN, 2024)</span></li>
      <li><span>Life expectancy</span><span>74.47 years (BPS, 2024)</span></li>
      <li><span>Human Development Index</span><span>75.02 (BPS, 2024)</span></li>
    </ul>
    ${srcLine("BPS Statistical Yearbook 2025; UN World Population Prospects 2024.")}
  </section>`;
}

/* ---------------- Provinces ---------------- */
let provState = { q: "", island: "All", sort: "pop", dir: -1 };

function viewProvinces() {
  const islands = ["All", ...new Set(PROVINCES.map((p) => p.island))];
  return `
  <p class="breadcrumb"><a href="#/">Home</a> / Provinces</p>
  <h1>All 38 provinces</h1>
  <p class="muted">Search, filter by island group, or tap a column heading to sort.
  Every province name opens its own profile page.</p>
  <div class="controls">
    <input type="search" id="prov-search" placeholder="Search a province or capital…" value="${esc(provState.q)}" aria-label="Search provinces">
    <select id="prov-island" aria-label="Filter by island group">
      ${islands.map((i) => `<option ${i === provState.island ? "selected" : ""}>${i}</option>`).join("")}
    </select>
  </div>
  <div class="table-scroll"><table id="prov-table">
    <thead><tr>
      <th>#</th>
      <th><button data-sort="name">Province ↕</button></th>
      <th><button data-sort="island">Island group ↕</button></th>
      <th class="num"><button data-sort="pop">Population (m) ↕</button></th>
      <th class="num"><button data-sort="area">Area (km²) ↕</button></th>
      <th class="num"><button data-sort="density">Density ↕</button></th>
      <th class="num"><button data-sort="grdpPc">GRDP / capita (Rp m) ↕</button></th>
      <th class="num"><button data-sort="poverty">Poverty % ↕</button></th>
    </tr></thead>
    <tbody id="prov-body"></tbody>
  </table></div>
  <p class="muted" id="prov-count"></p>
  ${srcLine("Population: BPS mid-2024 estimates, rounded. GRDP per capita: BPS provincial accounts 2024. Poverty: BPS, September 2024. Density computed from population and area.")}
  <div class="callout"><strong>Did you know?</strong> The five least populous provinces are all in
  Papua and North Kalimantan — together they hold fewer people than the city of Surabaya.</div>`;
}

function renderProvinceRows() {
  const body = document.getElementById("prov-body");
  const count = document.getElementById("prov-count");
  if (!body) return;
  const q = provState.q.trim().toLowerCase();
  let rows = PROVINCES.filter(
    (p) =>
      (provState.island === "All" || p.island === provState.island) &&
      (!q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)),
  );
  const key = provState.sort;
  rows = [...rows].sort((a, b) => {
    const av = key === "density" ? densityOf(a) : a[key];
    const bv = key === "density" ? densityOf(b) : b[key];
    return (typeof av === "string" ? av.localeCompare(bv) : av - bv) * provState.dir;
  });
  body.innerHTML = rows
    .map(
      (p, i) =>
        `<tr><td><span class="rank">${i + 1}</span></td><td>${provinceLink(p)}</td><td>${esc(p.island)}</td>` +
        `<td class="num">${fmt(p.pop, 2)}</td><td class="num">${fmt(p.area, 0)}</td>` +
        `<td class="num">${fmt(densityOf(p), 0)}</td><td class="num">${fmt(p.grdpPc, 1)}</td>` +
        `<td class="num">${fmt(p.poverty, 2)}</td></tr>`,
    )
    .join("") || `<tr><td colspan="8">No province matches that search.</td></tr>`;
  if (count) count.textContent = `Showing ${rows.length} of 38 provinces.`;
}

function bindProvinces() {
  const search = document.getElementById("prov-search");
  const island = document.getElementById("prov-island");
  if (search) {
    search.addEventListener("input", () => { provState.q = search.value; renderProvinceRows(); });
    search.addEventListener("keydown", (e) => { if (e.key === "Enter") e.preventDefault(); });
  }
  if (island) island.addEventListener("change", () => { provState.island = island.value; renderProvinceRows(); });
  document.querySelectorAll("#prov-table th button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.sort;
      if (provState.sort === k) provState.dir *= -1;
      else { provState.sort = k; provState.dir = k === "name" || k === "island" ? 1 : -1; }
      renderProvinceRows();
    });
  });
  renderProvinceRows();
}

/* ---------------- Province detail ---------------- */
function viewProvince(slug) {
  const p = provinceBySlug(slug);
  if (!p) return `<h1>Province not found</h1><p>That province is not in the 38. <a href="#/provinces">See all provinces →</a></p>`;
  const rank = [...PROVINCES].sort((a, b) => b.pop - a.pop).findIndex((x) => x.slug === slug) + 1;
  const share = (p.pop / COUNTRY.population2024) * 100;
  const neighbours = PROVINCES.filter((x) => x.island === p.island && x.slug !== slug)
    .sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `
  <p class="breadcrumb"><a href="#/">Home</a> / <a href="#/provinces">Provinces</a> / ${esc(p.name)}</p>
  <h1>${esc(p.name)}</h1>
  <p class="muted">Capital ${esc(p.capital)} · ${esc(p.island)} · ranked #${rank} of 38 by population</p>
  <div class="kpis">
    ${kpi(fmt(p.pop, 2) + "m", "Population", fmt(share, 2) + "% of Indonesia · BPS 2024")}
    ${kpi(fmt(densityOf(p), 0) + " /km²", "Density", "National average: 147 /km²")}
    ${kpi("Rp " + fmt(p.grdpPc, 1) + "m", "GRDP per capita", "BPS provincial accounts 2024")}
    ${kpi(fmt(p.poverty, 2) + "%", "Poverty rate", "BPS, September 2024")}
  </div>
  <div class="grid2">
    <section class="card">
      <h2>Profile</h2>
      <ul class="factlist">
        <li><span>Capital</span><span>${esc(p.capital)}</span></li>
        <li><span>Island group</span><span>${esc(p.island)}</span></li>
        <li><span>Land area</span><span>${fmt(p.area, 0)} km²</span></li>
        <li><span>Population rank</span><span>#${rank} of 38</span></li>
        <li><span>Share of Indonesia</span><span>${fmt(share, 2)}%</span></li>
        <li><span>People per km²</span><span>${fmt(densityOf(p), 0)}</span></li>
      </ul>
      <p class="small muted">Population and area: BPS mid-2024 estimates. Density is computed from those two figures.</p>
      <p><a class="btn" href="#/compare?a=${p.slug}">Compare ${esc(p.name)} with another province →</a></p>
    </section>
    <section class="card">
      <h2>Other provinces in ${esc(p.island)}</h2>
      ${hbars(neighbours.map((x) => ({ label: x.name, value: x.pop, cls: x.slug === slug ? "amber" : "" })), Math.max(p.pop, ...neighbours.map((x) => x.pop)), (v) => fmt(v, 2) + "m")}
      <p class="small muted">Population in millions, BPS mid-2024 estimates.</p>
    </section>
  </div>
  <p><a href="#/provinces">← Back to all provinces</a></p>`;
}

/* ---------------- Economy ---------------- */
let econMetric = "gdp";
function viewEconomy() {
  return `
  <p class="breadcrumb"><a href="#/">Home</a> / Economy</p>
  <h1>The economy</h1>
  <p class="muted">Southeast Asia's largest economy: Rp 23,821.1 trillion of GDP in 2025, growing
  5.11% — the fastest since the pandemic rebound. Switch the chart below between GDP,
  growth and income per person.</p>
  <div class="kpis">
    ${kpi("Rp 23,821tn", "GDP 2025", "BPS, 5 Feb 2026 · Rp 22,139tn in 2024")}
    ${kpi("5.11%", "Growth 2025", "BPS c-to-c · 5.03% in 2024, 5.05% in 2023")}
    ${kpi("Rp 83.7m", "GDP per capita 2025", "≈ US$ 5,083 · BPS 2025")}
    ${kpi("1.57%", "Inflation 2024", "BPS CPI, December 2024 y-on-y")}
  </div>
  <section class="card">
    <h2 id="econ-title">GDP at current prices, 2020–2025</h2>
    <div class="controls pill-group" role="group" aria-label="Choose indicator">
      <button class="pill" data-metric="gdp" aria-pressed="true">GDP (Rp trillion)</button>
      <button class="pill" data-metric="growth" aria-pressed="false">Growth (%)</button>
      <button class="pill" data-metric="percapita" aria-pressed="false">GDP per capita (Rp m)</button>
    </div>
    <div id="econ-chart"></div>
    <p class="src" id="econ-src">Source: Statistics Indonesia (BPS), national accounts. GDP at current market prices.</p>
  </section>
  <div class="grid2">
    <section class="card">
      <h2>What the economy is made of</h2>
      <p class="muted">Share of GDP by sector, 2024. Manufacturing is the largest single sector;
      services together are more than half the economy.</p>
      ${shareBars(GDP_SHARE_2024.map((s) => ({ label: s.sector, value: s.share })))}
      ${srcLine("BPS national accounts 2024. Shares may not sum to 100% due to rounding.")}
    </section>
    <section class="card">
      <h2>Reading the numbers</h2>
      <ul class="factlist">
        <li><span>GDP 2024</span><span>Rp 22,138.96 trillion</span></li>
        <li><span>GDP 2025</span><span>Rp 23,821.1 trillion</span></li>
        <li><span>Growth 2022</span><span>5.31% — post-pandemic rebound</span></li>
        <li><span>Growth 2020</span><span>−2.07% — pandemic contraction</span></li>
        <li><span>GDP per capita 2024</span><span>Rp 78.62m (US$ 4,960.33)</span></li>
        <li><span>Unemployment</span><span>4.91% (Aug 2024)</span></li>
        <li><span>Gini ratio</span><span>0.379 (Mar 2024)</span></li>
      </ul>
      ${srcLine("BPS press releases 5 Feb 2025 and 5 Feb 2026; Sakernas August 2024.")}
      <div class="callout"><strong>Why it matters:</strong> at about 5% growth against roughly 1%
      population growth, income per person rises about 4% a year — the engine behind Indonesia's
      rising middle class.</div>
    </section>
  </div>`;
}

function renderEconChart() {
  const box = document.getElementById("econ-chart");
  const title = document.getElementById("econ-title");
  const src = document.getElementById("econ-src");
  if (!box) return;
  if (econMetric === "growth") {
    title.textContent = "Real GDP growth, 2020–2025 (%)";
    box.innerHTML = columns(
      GDP_SERIES.map((d) => ({ label: String(d.year), value: d.growth, cls: d.growth < 0 ? "red" : d.year === 2025 ? "amber" : "" })),
      (v) => fmt(v, 2) + "%",
      { max: 6 },
    );
    src.textContent = "Source: Statistics Indonesia (BPS). Cumulative (c-to-c) real growth; 2020 was the pandemic contraction (−2.07%).";
  } else if (econMetric === "percapita") {
    title.textContent = "GDP per capita, 2020–2025 (million rupiah)";
    box.innerHTML = columns(GDP_SERIES.map((d) => ({ label: String(d.year), value: d.perCapitaRpM, cls: d.year === 2025 ? "amber" : "" })), (v) => "Rp " + fmt(v, 1) + "m", { max: 90 });
    src.textContent = "Source: Statistics Indonesia (BPS). GDP per capita at current prices.";
  } else {
    title.textContent = "GDP at current prices, 2020–2025";
    box.innerHTML = columns(GDP_SERIES.map((d) => ({ label: String(d.year), value: d.gdpRpT, cls: d.year === 2025 ? "amber" : "" })), (v) => "Rp " + fmt(v, 0) + "tn", { max: 25000 });
    src.textContent = "Source: Statistics Indonesia (BPS), national accounts. GDP at current market prices.";
  }
}

function bindEconomy() {
  document.querySelectorAll(".pill[data-metric]").forEach((btn) => {
    btn.addEventListener("click", () => {
      econMetric = btn.dataset.metric;
      document.querySelectorAll(".pill[data-metric]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderEconChart();
    });
  });
  renderEconChart();
}

/* ---------------- People ---------------- */
function viewPeople() {
  return `
  <p class="breadcrumb"><a href="#/">Home</a> / People</p>
  <h1>People</h1>
  <p class="muted">A young country getting older slowly: median age 30.1, and one Indonesian in
  four is under 15. Life expectancy has risen to 74.47 years.</p>
  <div class="kpis">
    ${kpi("30.1 yrs", "Median age", "UN WPP 2024")}
    ${kpi("74.47 yrs", "Life expectancy", "BPS 2024")}
    ${kpi("75.02", "Human Development Index", "BPS 2024 — high category")}
    ${kpi("58.8%", "Urban", "UN WPP 2024 — up from 57.9% in 2023")}
  </div>
  <div class="grid2">
    <section class="card">
      <h2>Age structure, 2024</h2>
      <p class="muted">Share of the population in each age band. The wide base is the demographic
      dividend: a large working-age population supporting relatively few dependants.</p>
      ${shareBars(AGE_STRUCTURE_2024.map((a) => ({ label: a.group + " years", value: a.share, cls: a.group === "25–54" ? "amber" : "" })))}
      ${srcLine("UN World Population Prospects 2024, medium variant; shares rounded.")}
    </section>
    <section class="card">
      <h2>Population growth is slowing</h2>
      ${columns(POPULATION_SERIES.slice(-6).map((d) => ({ label: String(d.year), value: d.growth, cls: d.year === 2025 ? "amber" : "" })), (v) => fmt(v, 2) + "%", { max: 1.4 })}
      ${srcLine("BPS mid-year estimates; annual population growth, percent.")}
      <div class="callout"><strong>What it means:</strong> growth fell from 1.2% a year in the
      2010s to about 0.8–1.0% now. Indonesia still adds roughly 2–3 million people a year —
      a city the size of Medan, every year.</div>
    </section>
  </div>
  <section class="card">
    <h2>Well-being, 2024</h2>
    <ul class="factlist">
      <li><span>Poverty rate</span><span>8.57% (September 2024, BPS)</span></li>
      <li><span>Open unemployment</span><span>4.91% (August 2024, BPS)</span></li>
      <li><span>Gini ratio (inequality)</span><span>0.379 (March 2024, BPS)</span></li>
      <li><span>Human Development Index</span><span>75.02 (BPS, 2024)</span></li>
      <li><span>Life expectancy at birth</span><span>74.47 years (BPS, 2024)</span></li>
      <li><span>Urban population</span><span>58.8% (UN, 2024)</span></li>
    </ul>
    ${srcLine("BPS Susenas and Sakernas; UN World Population Prospects 2024.")}
    <p><a class="btn" href="#/sources">See every source →</a></p>
  </section>`;
}

/* ---------------- Compare ---------------- */
function viewCompare() {
  const opts = PROVINCES.map((p) => `<option value="${p.slug}">${esc(p.name)}</option>`).join("");
  return `
  <p class="breadcrumb"><a href="#/">Home</a> / Compare</p>
  <h1>Compare two provinces</h1>
  <p class="muted">Pick any two of the 38 provinces and see them side by side — population,
  density, income per person and poverty.</p>
  <div class="controls">
    <select id="cmp-a" aria-label="First province">${opts}</select>
    <span class="vs">vs</span>
    <select id="cmp-b" aria-label="Second province">${opts}</select>
  </div>
  <div class="compare-grid" id="cmp-out"></div>
  ${srcLine("Population: BPS mid-2024 estimates. GRDP per capita: BPS provincial accounts 2024. Poverty: BPS, September 2024. Density computed from population and area.")}`;
}

function compareCard(p, other) {
  const rows = [
    ["Population", fmt(p.pop, 2) + "m", p.pop > other.pop],
    ["Density", fmt(densityOf(p), 0) + " /km²", densityOf(p) > densityOf(other)],
    ["Land area", fmt(p.area, 0) + " km²", p.area > other.area],
    ["GRDP per capita", "Rp " + fmt(p.grdpPc, 1) + "m", p.grdpPc > other.grdpPc],
    ["Poverty rate", fmt(p.poverty, 2) + "%", p.poverty < other.poverty],
  ];
  return `<section class="card"><h2><a href="#/province/${p.slug}">${esc(p.name)}</a></h2>
    <p class="muted">${esc(p.capital)} · ${esc(p.island)}</p>
    ${rows.map(([k, v, win]) => `<div class="statline"><span>${k}</span><b class="${win ? "winner" : ""}">${v}</b></div>`).join("")}
    <p class="small muted">Highlighted value leads this pair (lower poverty is better).</p></section>`;
}

function renderCompare() {
  const a = document.getElementById("cmp-a");
  const b = document.getElementById("cmp-b");
  const out = document.getElementById("cmp-out");
  if (!a || !b || !out) return;
  const pa = provinceBySlug(a.value);
  const pb = provinceBySlug(b.value);
  out.innerHTML = compareCard(pa, pb) + compareCard(pb, pa);
}

function bindCompare(preselect) {
  const a = document.getElementById("cmp-a");
  const b = document.getElementById("cmp-b");
  if (!a || !b) return;
  if (preselect && provinceBySlug(preselect)) a.value = preselect;
  b.value = a.value === "west-java" ? "east-java" : "west-java";
  if (preselect === "west-java") b.value = "east-java";
  a.addEventListener("change", renderCompare);
  b.addEventListener("change", renderCompare);
  renderCompare();
}

/* ---------------- Sources ---------------- */
function viewSources() {
  return `
  <p class="breadcrumb"><a href="#/">Home</a> / Sources</p>
  <h1>Sources &amp; methods</h1>
  <p class="muted">Every figure on this site is listed here with its publisher and the release
  it comes from. Figures are rounded for readability; the underlying values are those
  published by the source. Province populations are mid-2024 estimates rounded to two
  decimals — small rounding differences mean the 38 provinces sum to about 281.6 million.</p>
  <div class="table-scroll"><table>
    <thead><tr><th>Figure</th><th>Source</th><th>Note</th></tr></thead>
    <tbody>${SOURCES.map((s) => `<tr><td>${esc(s.figure)}</td><td>${esc(s.source)}</td><td>${esc(s.note)}</td></tr>`).join("")}</tbody>
  </table></div>
  <div class="callout"><strong>About this site:</strong> "Indonesia in Numbers" is an independent,
  original reference site. It is not affiliated with Statistics Indonesia (BPS) or the
  United Nations; it cites their published figures. All data is bundled with the site —
  it makes no network requests and works offline. Figures checked 28 November 2026.</div>
  <h2>How to use this site</h2>
  <div class="chips">
    <span class="chip">Overview — the country at a glance</span>
    <span class="chip">Provinces — search, sort, open a profile</span>
    <span class="chip">Economy — switch GDP, growth, per capita</span>
    <span class="chip">People — age, well-being, urbanisation</span>
    <span class="chip">Compare — any two provinces head to head</span>
  </div>`;
}

/* ---------------- Router ---------------- */
const NAV = [
  ["#/", "Overview"],
  ["#/provinces", "Provinces"],
  ["#/economy", "Economy"],
  ["#/people", "People"],
  ["#/compare", "Compare"],
  ["#/sources", "Sources"],
];

export function render() {
  const app = document.getElementById("app");
  const hash = location.hash || "#/";
  const raw = hash.slice(2); // e.g. "provinces" or "province/west-java?a=x"
  const [pathRaw, query] = raw.split("?");
  const path = "/" + (pathRaw || "");
  const params = new URLSearchParams(query || "");
  let html = "";
  let after = null;
  if (path === "" || path === "/") html = viewOverview();
  else if (path === "/provinces") { html = viewProvinces(); after = bindProvinces; }
  else if (path.startsWith("/province/")) html = viewProvince(path.slice(10));
  else if (path === "/economy") { html = viewEconomy(); after = bindEconomy; }
  else if (path === "/people") html = viewPeople();
  else if (path === "/compare") { html = viewCompare(); after = () => bindCompare(params.get("a")); }
  else if (path === "/sources") html = viewSources();
  else html = `<h1>Page not found</h1><p><a href="#/">Back to the overview →</a></p>`;

  const activeKey = path.startsWith("/province/") ? "#/provinces" : path === "/" ? "#/" : "#" + path;
  app.innerHTML = html + `<footer class="site">Indonesia in Numbers — an independent statistics
    reference. Figures: Statistics Indonesia (BPS) and the United Nations, as cited on each page.
    <a href="#/sources">Sources &amp; methods</a> · Data checked 28 November 2026 · Works offline.</footer>`;
  document.querySelectorAll("nav.mainnav a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === activeKey || (activeKey === "#/" && a.getAttribute("href") === "#/"));
  });
  window.scrollTo(0, 0);
  if (after) after();
}

export function navHtml() {
  return NAV.map(([href, label]) => `<a href="${href}">${label}</a>`).join("");
}
