// Japan in Numbers — the figures this site shows.
//
// Every number below comes from a public release named on the Sources
// page (Statistics Bureau, Ministry of Health, Labour and Welfare,
// Cabinet Office, Ministry of Finance, Bank of Japan, MEXT, OECD).
// Populations are as of 1 October each year and include foreign
// residents; births and deaths are the final vital statistics for
// Japanese nationals. Nothing here is estimated by this site.

export const YEARS = [2020, 2021, 2022, 2023, 2024];

// Total population, thousands of people (Statistics Bureau, Population Estimates).
export const POPULATION = {
  2020: 126146,
  2021: 125502,
  2022: 124947,
  2023: 124352,
  2024: 123802,
};

// Age structure, thousands of people (Statistics Bureau, Population Estimates).
// u15: under 15, w: 15 to 64, o65: 65 and over.
export const AGE = {
  2020: { u15: 15031, w: 75088, o65: 36026 },
  2021: { u15: 14784, w: 74504, o65: 36214 },
  2022: { u15: 14502, w: 74208, o65: 36236 },
  2023: { u15: 14173, w: 73952, o65: 36227 },
  2024: { u15: 13830, w: 73728, o65: 36244 },
};

// Vital statistics, final counts for Japanese nationals (MHLW, Vital Statistics).
// tfr: total fertility rate.
export const VITAL = {
  2020: { births: 840835, deaths: 1372755, tfr: 1.33 },
  2021: { births: 811622, deaths: 1439809, tfr: 1.30 },
  2022: { births: 770759, deaths: 1568961, tfr: 1.26 },
  2023: { births: 727288, deaths: 1576016, tfr: 1.20 },
  2024: { births: 686173, deaths: 1605378, tfr: 1.15 },
};

// Economy (Cabinet Office, National Accounts; Statistics Bureau, CPI and
// Labour Force Survey; Ministry of Finance, Trade Statistics and Balance
// of Payments; Bank of Japan, foreign reserves).
// gdp: nominal GDP, trillion yen. real: real GDP growth, percent.
// cpi: consumer price index, all items, year-on-year percent.
// unemp: unemployment rate, annual average, percent.
// trade: trade balance, trillion yen (customs basis).
// current: current account balance, trillion yen.
// reserves: foreign reserves at year-end, billion US dollars.
export const ECONOMY = {
  2020: { gdp: 539.1, real: -4.2, cpi: 0.0, unemp: 2.8, trade: 0.7, current: 17.2, reserves: 1391 },
  2021: { gdp: 550.5, real: 2.7, cpi: -0.2, unemp: 2.8, trade: -1.8, current: 20.1, reserves: 1406 },
  2022: { gdp: 560.7, real: 1.0, cpi: 2.5, unemp: 2.6, trade: -20.0, current: 9.2, reserves: 1225 },
  2023: { gdp: 591.5, real: 1.7, cpi: 3.3, unemp: 2.6, trade: -9.3, current: 21.1, reserves: 1279 },
  2024: { gdp: 609.3, real: 0.2, cpi: 2.7, unemp: 2.5, trade: -5.3, current: 29.3, reserves: 1298 },
};

// Health (MHLW, Abridged Life Tables and Vital Statistics).
// male / female: life expectancy at birth, years.
// imr: infant mortality rate, deaths under age 1 per 1,000 live births.
export const HEALTH = {
  2020: { male: 81.56, female: 87.71, imr: 1.8 },
  2021: { male: 81.47, female: 87.57, imr: 1.7 },
  2022: { male: 81.05, female: 87.09, imr: 1.7 },
  2023: { male: 81.09, female: 87.14, imr: 1.6 },
  2024: { male: 81.09, female: 87.13, imr: 1.6 },
};

// Physicians (MHLW, Survey of Physicians, Dentists and Pharmacists —
// carried out every two years, so only 2020 and 2022 are shown).
export const DOCTORS = {
  2020: { count: 339623, per100k: 269.2 },
  2022: { count: 343275, per100k: 274.7 },
};

// Leading causes of death, 2024 (MHLW, Vital Statistics, final).
// share: percent of all deaths that year. The exact death count is
// shown only for cancer, the figure the release states outright;
// the other two rows give the published share.
export const CAUSES_2024 = [
  { cause: '悪性新生物（がん）', deaths: 384111, share: 23.9 },
  { cause: '心疾患', deaths: null, share: 14.1 },
  { cause: '老衰', deaths: null, share: 12.9 },
];

// PISA 2022, mean scores for 15-year-olds (OECD; MEXT summary).
// rankOecd: rank among OECD member countries. rankAll: rank among all
// 81 participating countries and regions.
export const PISA = {
  math: { label: '数学的リテラシー', jp: 536, oecd: 472, rankOecd: 1, rankAll: 5 },
  reading: { label: '読解力', jp: 516, oecd: 476, rankOecd: 2, rankAll: 3 },
  science: { label: '科学的リテラシー', jp: 547, oecd: 485, rankOecd: 1, rankAll: 2 },
};

// Japan's PISA mean scores, 2018 and 2022 (OECD; MEXT summary).
export const PISA_TREND = {
  2018: { math: 527, reading: 504, science: 529 },
  2022: { math: 536, reading: 516, science: 547 },
};

// University advancement rate, 2024 (MEXT, School Basic Survey).
// Share of the 18-year-old population entering university. A record high.
export const UNIV_RATE_2024 = 59.1;

// Ten most populous prefectures, 1 October 2024 (Statistics Bureau,
// Population Estimates). pop is in thousands; share is computed from
// the national total in the views.
export const PREFECTURES = [
  { name: '東京都', pop: 14178 },
  { name: '神奈川県', pop: 9225 },
  { name: '大阪府', pop: 8757 },
  { name: '愛知県', pop: 7460 },
  { name: '埼玉県', pop: 7332 },
  { name: '千葉県', pop: 6266 },
  { name: '兵庫県', pop: 5402 },
  { name: '北海道', pop: 5140 },
  { name: '福岡県', pop: 5116 },
  { name: '静岡県', pop: 3582 },
];

// Sources named on the Sources page, in the order they appear there.
export const SOURCES = [
  { name: '総務省統計局「人口推計」', note: '総人口・年齢3区分人口・都道府県別人口（各年10月1日現在）' },
  { name: '総務省統計局「国勢調査」', note: '2020年の人口（基準人口）' },
  { name: '厚生労働省「人口動態統計」', note: '出生数・死亡数・合計特殊出生率・乳児死亡率・死因別死亡数（確定数）' },
  { name: '厚生労働省「簡易生命表」', note: '平均寿命（男女別）' },
  { name: '厚生労働省「医師・歯科医師・薬剤師統計」', note: '医師数（2年に1度の調査）' },
  { name: '内閣府「国民経済計算」', note: '名目GDP・実質GDP成長率' },
  { name: '総務省統計局「消費者物価指数」「労働力調査」', note: '消費者物価指数（前年比）・完全失業率' },
  { name: '財務省「貿易統計」「国際収支統計」', note: '貿易収支・経常収支' },
  { name: '日本銀行「外貨準備高」', note: '年末の外貨準備高' },
  { name: '文部科学省「学校基本調査」', note: '大学進学率' },
  { name: 'OECD「PISA 2022」', note: '15歳の数学・読解力・科学の平均得点（文部科学省まとめ）' },
];
