// Indonesia in Numbers — all figures bundled locally, no network at runtime.
// Headline figures: Statistics Indonesia (BPS) releases, World Bank WDI where noted.
// Each figure carries its source and year on the page that shows it (see sources.js
// notes inside views.js and the Sources page). Province populations are BPS mid-year
// estimates for 2024, rounded to two decimals; they sum to about 281.6 million.

export const COUNTRY = {
  name: "Indonesia",
  capital: "Jakarta",
  independence: "17 August 1945",
  provinces: 38,
  islands: 17508,
  landAreaKm2: 1904569,
  population2024: 281.6, // million, BPS mid-year estimate 2024
  population2025: 284.7, // million, BPS SUPAS 2025
  density2024: 147, // people per km2 of land
  urbanShare2024: 58.8, // percent, UN WPP 2024 revision
  medianAge2024: 30.1, // years, UN WPP 2024 revision
  lifeExpectancy2024: 74.47, // years, BPS 2024
  hdi2024: 75.02, // Human Development Index, BPS 2024
  gdp2024RpT: 22138.96, // trillion rupiah, current prices, BPS Feb 2025
  gdp2025RpT: 23821.1, // trillion rupiah, current prices, BPS Feb 2026
  growth2024: 5.03, // percent c-to-c, BPS
  growth2025: 5.11, // percent c-to-c, BPS
  gdpPerCapita2024RpM: 78.62, // million rupiah, BPS 2024
  gdpPerCapita2024Usd: 4960.33, // US dollars, BPS 2024
  gdpPerCapita2025RpM: 83.7, // million rupiah, BPS 2025
  povertySep2024: 8.57, // percent, BPS September 2024
  unemploymentAug2024: 4.91, // percent, BPS August 2024
  inflation2024: 1.57, // percent y-on-y December 2024, BPS
  giniMar2024: 0.379, // Gini ratio, BPS March 2024
};

export const POPULATION_SERIES = [
  { year: 2015, pop: 255.6, growth: 1.21 },
  { year: 2016, pop: 258.7, growth: 1.20 },
  { year: 2017, pop: 261.9, growth: 1.21 },
  { year: 2018, pop: 265.0, growth: 1.19 },
  { year: 2019, pop: 268.1, growth: 1.18 },
  { year: 2020, pop: 271.1, growth: 1.13 },
  { year: 2021, pop: 273.9, growth: 1.04 },
  { year: 2022, pop: 276.7, growth: 1.02 },
  { year: 2023, pop: 279.4, growth: 0.99 },
  { year: 2024, pop: 281.6, growth: 0.83 },
  { year: 2025, pop: 284.7, growth: 1.10 },
];

export const GDP_SERIES = [
  { year: 2020, gdpRpT: 15434, growth: -2.07, perCapitaRpM: 56.9 },
  { year: 2021, gdpRpT: 16977, growth: 3.70, perCapitaRpM: 62.0 },
  { year: 2022, gdpRpT: 19588, growth: 5.31, perCapitaRpM: 70.8 },
  { year: 2023, gdpRpT: 20892, growth: 5.05, perCapitaRpM: 75.0 },
  { year: 2024, gdpRpT: 22139, growth: 5.03, perCapitaRpM: 78.62 },
  { year: 2025, gdpRpT: 23821, growth: 5.11, perCapitaRpM: 83.7 },
];

export const GDP_SHARE_2024 = [
  { sector: "Manufacturing", share: 18.98 },
  { sector: "Wholesale & retail trade", share: 12.85 },
  { sector: "Agriculture, forestry & fishing", share: 12.51 },
  { sector: "Mining & quarrying", share: 9.12 },
  { sector: "Construction", share: 9.90 },
  { sector: "Transport & storage", share: 6.30 },
  { sector: "Information & communication", share: 4.17 },
  { sector: "Financial & insurance", share: 4.18 },
  { sector: "Real estate", share: 2.57 },
  { sector: "Other services", share: 19.42 },
];

export const AGE_STRUCTURE_2024 = [
  { group: "0–14", share: 24.0 },
  { group: "15–24", share: 16.8 },
  { group: "25–54", share: 42.1 },
  { group: "55–64", share: 9.4 },
  { group: "65+", share: 7.7 },
];

export const ISLANDS = [
  { island: "Java", pop: 156.0, share: 55.4, density: 1212 },
  { island: "Sumatra", pop: 60.2, share: 21.4, density: 127 },
  { island: "Sulawesi", pop: 20.5, share: 7.3, density: 109 },
  { island: "Kalimantan", pop: 17.5, share: 6.2, density: 32 },
  { island: "Papua region", pop: 6.1, share: 2.2, density: 15 },
  { island: "Bali & Nusa Tenggara", pop: 15.7, share: 5.6, density: 213 },
  { island: "Maluku", pop: 3.5, share: 1.2, density: 47 },
];

// Provinces: name, island group, population (million, BPS mid-2024 estimate,
// rounded), land area (km2, BPS), capital, GRDP per capita (million Rp, 2024,
// BPS provincial accounts, rounded), poverty rate (percent, Sep 2024, BPS).
export const PROVINCES = [
  { slug: "aceh", name: "Aceh", island: "Sumatra", pop: 5.55, area: 57957, capital: "Banda Aceh", grdpPc: 33.9, poverty: 14.23 },
  { slug: "north-sumatra", name: "North Sumatra", island: "Sumatra", pop: 16.13, area: 72981, capital: "Medan", grdpPc: 68.4, poverty: 8.07 },
  { slug: "west-sumatra", name: "West Sumatra", island: "Sumatra", pop: 5.96, area: 42013, capital: "Padang", grdpPc: 55.3, poverty: 5.42 },
  { slug: "riau", name: "Riau", island: "Sumatra", pop: 6.97, area: 87024, capital: "Pekanbaru", grdpPc: 141.5, poverty: 6.06 },
  { slug: "jambi", name: "Jambi", island: "Sumatra", pop: 3.68, area: 50058, capital: "Jambi", grdpPc: 74.3, poverty: 7.99 },
  { slug: "south-sumatra", name: "South Sumatra", island: "Sumatra", pop: 8.84, area: 91592, capital: "Palembang", grdpPc: 71.2, poverty: 11.32 },
  { slug: "bengkulu", name: "Bengkulu", island: "Sumatra", pop: 2.11, area: 19919, capital: "Bengkulu", grdpPc: 47.4, poverty: 13.86 },
  { slug: "lampung", name: "Lampung", island: "Sumatra", pop: 9.32, area: 34624, capital: "Bandar Lampung", grdpPc: 49.8, poverty: 10.69 },
  { slug: "bangka-belitung", name: "Bangka Belitung Islands", island: "Sumatra", pop: 1.52, area: 16424, capital: "Pangkal Pinang", grdpPc: 62.5, poverty: 4.56 },
  { slug: "riau-islands", name: "Riau Islands", island: "Sumatra", pop: 2.23, area: 8201, capital: "Tanjung Pinang", grdpPc: 151.3, poverty: 5.37 },
  { slug: "jakarta", name: "Jakarta", island: "Java", pop: 10.68, area: 664, capital: "Jakarta", grdpPc: 322.5, poverty: 4.14 },
  { slug: "west-java", name: "West Java", island: "Java", pop: 50.35, area: 35378, capital: "Bandung", grdpPc: 54.4, poverty: 7.46 },
  { slug: "central-java", name: "Central Java", island: "Java", pop: 37.89, area: 32801, capital: "Semarang", grdpPc: 47.4, poverty: 10.47 },
  { slug: "yogyakarta", name: "Yogyakarta", island: "Java", pop: 3.77, area: 3133, capital: "Yogyakarta", grdpPc: 47.2, poverty: 10.54 },
  { slug: "east-java", name: "East Java", island: "Java", pop: 41.81, area: 47803, capital: "Surabaya", grdpPc: 72.4, poverty: 10.09 },
  { slug: "banten", name: "Banten", island: "Java", pop: 12.43, area: 9663, capital: "Serang", grdpPc: 66.1, poverty: 5.84 },
  { slug: "bali", name: "Bali", island: "Bali & Nusa Tenggara", pop: 4.41, area: 5780, capital: "Denpasar", grdpPc: 68.5, poverty: 4.06 },
  { slug: "west-nusa-tenggara", name: "West Nusa Tenggara", island: "Bali & Nusa Tenggara", pop: 5.66, area: 18572, capital: "Mataram", grdpPc: 31.4, poverty: 12.48 },
  { slug: "east-nusa-tenggara", name: "East Nusa Tenggara", island: "Bali & Nusa Tenggara", pop: 5.66, area: 48718, capital: "Kupang", grdpPc: 25.8, poverty: 19.02 },
  { slug: "west-kalimantan", name: "West Kalimantan", island: "Kalimantan", pop: 5.80, area: 147307, capital: "Pontianak", grdpPc: 51.1, poverty: 6.78 },
  { slug: "central-kalimantan", name: "Central Kalimantan", island: "Kalimantan", pop: 2.81, area: 153564, capital: "Palangka Raya", grdpPc: 73.5, poverty: 5.11 },
  { slug: "south-kalimantan", name: "South Kalimantan", island: "Kalimantan", pop: 4.28, area: 38744, capital: "Banjarbaru", grdpPc: 67.8, poverty: 4.20 },
  { slug: "east-kalimantan", name: "East Kalimantan", island: "Kalimantan", pop: 4.03, area: 127268, capital: "Samarinda", grdpPc: 219.6, poverty: 5.78 },
  { slug: "north-kalimantan", name: "North Kalimantan", island: "Kalimantan", pop: 0.74, area: 70131, capital: "Tanjung Selor", grdpPc: 187.6, poverty: 6.71 },
  { slug: "north-sulawesi", name: "North Sulawesi", island: "Sulawesi", pop: 2.72, area: 13852, capital: "Manado", grdpPc: 67.3, poverty: 7.05 },
  { slug: "central-sulawesi", name: "Central Sulawesi", island: "Sulawesi", pop: 3.09, area: 61841, capital: "Palu", grdpPc: 93.4, poverty: 12.31 },
  { slug: "south-sulawesi", name: "South Sulawesi", island: "Sulawesi", pop: 9.36, area: 46717, capital: "Makassar", grdpPc: 68.6, poverty: 7.87 },
  { slug: "southeast-sulawesi", name: "Southeast Sulawesi", island: "Sulawesi", pop: 2.82, area: 38068, capital: "Kendari", grdpPc: 69.8, poverty: 10.75 },
  { slug: "gorontalo", name: "Gorontalo", island: "Sulawesi", pop: 1.27, area: 11257, capital: "Gorontalo", grdpPc: 38.7, poverty: 14.31 },
  { slug: "west-sulawesi", name: "West Sulawesi", island: "Sulawesi", pop: 1.55, area: 16787, capital: "Mamuju", grdpPc: 39.9, poverty: 11.02 },
  { slug: "maluku", name: "Maluku", island: "Maluku", pop: 2.00, area: 46914, capital: "Ambon", grdpPc: 34.1, poverty: 15.87 },
  { slug: "north-maluku", name: "North Maluku", island: "Maluku", pop: 1.45, area: 31983, capital: "Sofifi", grdpPc: 63.2, poverty: 6.27 },
  { slug: "southwest-papua", name: "Southwest Papua", island: "Papua", pop: 0.62, area: 39167, capital: "Sorong", grdpPc: 76.4, poverty: 21.89 },
  { slug: "west-papua", name: "West Papua", island: "Papua", pop: 0.56, area: 60687, capital: "Manokwari", grdpPc: 92.8, poverty: 20.90 },
  { slug: "central-papua", name: "Central Papua", island: "Papua", pop: 1.39, area: 61135, capital: "Nabire", grdpPc: 64.6, poverty: 29.78 },
  { slug: "south-papua", name: "South Papua", island: "Papua", pop: 0.55, area: 117849, capital: "Merauke", grdpPc: 46.9, poverty: 19.12 },
  { slug: "highland-papua", name: "Highland Papua", island: "Papua", pop: 1.48, area: 51313, capital: "Wamena", grdpPc: 19.4, poverty: 34.29 },
  { slug: "papua", name: "Papua", island: "Papua", pop: 1.10, area: 81937, capital: "Jayapura", grdpPc: 69.2, poverty: 24.52 },
];

export const SOURCES = [
  { figure: "Population 281.6 million (mid-2024); 284.7 million (SUPAS 2025)", source: "Statistics Indonesia (BPS)", note: "Mid-year population estimates; Intercensal Population Survey (SUPAS) 2025" },
  { figure: "GDP Rp 22,138.96 trillion (2024); Rp 23,821.1 trillion (2025)", source: "Statistics Indonesia (BPS)", note: "BPS press releases, 5 Feb 2025 and 5 Feb 2026" },
  { figure: "Economic growth 5.03% (2024); 5.11% (2025)", source: "Statistics Indonesia (BPS)", note: "Cumulative (c-to-c) real GDP growth" },
  { figure: "GDP per capita Rp 78.62 million / US$ 4,960.33 (2024)", source: "Statistics Indonesia (BPS)", note: "BPS press release, 5 Feb 2025" },
  { figure: "Poverty rate 8.57% (September 2024)", source: "Statistics Indonesia (BPS)", note: "National poverty line, Susenas" },
  { figure: "Open unemployment 4.91% (August 2024)", source: "Statistics Indonesia (BPS)", note: "Labour Force Survey (Sakernas)" },
  { figure: "Inflation 1.57% (2024); Gini 0.379 (March 2024)", source: "Statistics Indonesia (BPS)", note: "Consumer Price Index; Susenas" },
  { figure: "Human Development Index 75.02; life expectancy 74.47 years (2024)", source: "Statistics Indonesia (BPS)", note: "Human Development Index release 2024" },
  { figure: "Urban share 58.8%; median age 30.1 (2024)", source: "United Nations, World Population Prospects 2024", note: "Medium-fertility variant" },
  { figure: "Province populations, areas and capitals", source: "Statistics Indonesia (BPS)", note: "Mid-2024 provincial estimates, rounded; new Papua provinces as of 2022" },
  { figure: "Number of islands 17,508; land area 1,904,569 km²", source: "Statistics Indonesia (BPS) / Ministry of Marine Affairs", note: "Official island count; BPS Statistical Yearbook" },
];

export function provinceBySlug(slug) {
  return PROVINCES.find((p) => p.slug === slug);
}

export function densityOf(p) {
  return Math.round((p.pop * 1000000) / p.area);
}
