// Japan in Numbers — the seven pages.
//
// Each function takes the shared state (selected year, the toggles and
// the region table's search and sort) and returns the page's HTML.
// The router in main.js drops the string into #view and the delegated
// handlers there keep every control working.

import {
  YEARS, POPULATION, AGE, VITAL, ECONOMY, HEALTH, DOCTORS,
  CAUSES_2024, PISA, PISA_TREND, UNIV_RATE_2024, PREFECTURES, SOURCES,
} from './data.js';
import { lineChart, barChart, groupedBars, ageStack, fmtNum } from './charts.js';

function man10(thousands) {
  return (thousands / 10).toLocaleString('ja-JP', { maximumFractionDigits: 1 });
}

function signed(n, unit) {
  return `${n > 0 ? '+' : ''}${n.toLocaleString('ja-JP')}${unit}`;
}

function escHtml(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function yearNote(year) {
  return `<p class="note">表示中の年：${year}年 — 上の年セレクタで切り替えられます。</p>`;
}

function kpiCard(label, value, unit, sub) {
  return `<article class="kpi"><p class="kpi-label">${label}</p>`
    + `<p class="kpi-value">${value}<span class="kpi-unit">${unit}</span></p>`
    + `<p class="kpi-sub">${sub}</p></article>`;
}

export function renderHome(state) {
  const y = state.year;
  const prev = y > 2020 ? y - 1 : null;
  const popDelta = prev === null ? '—' : signed(Math.round((POPULATION[y] - POPULATION[prev]) / 10), '万人');
  const birthDelta = prev === null ? '—' : signed(Math.round((VITAL[y].births - VITAL[prev].births) / 10000), '万人');
  const deathDelta = prev === null ? '—' : signed(Math.round((VITAL[y].deaths - VITAL[prev].deaths) / 10000), '万人');
  const gdpDelta = prev === null ? '—' : signed(Math.round((ECONOMY[y].gdp - ECONOMY[prev].gdp) * 10) / 10, '兆円');
  const popPoints = YEARS.map((yr) => ({ x: String(yr), y: Math.round(POPULATION[yr] / 10) }));
  const topBars = PREFECTURES.map((p) => ({ label: p.name, value: Math.round(p.pop / 10) }));
  return `
  <section class="hero">
    <p class="eyebrow">日本の公的統計を集めた、オフラインで読める図鑑</p>
    <h1>Japan in Numbers</h1>
    <p class="lede">日本の統計を、ひと目で。人口・経済・健康・教育・地域の数字を、出典つきで並べました。</p>
  </section>
  <section aria-label="主な指標">
    <h2>${y}年の日本 — 6つの数字</h2>
    <div class="kpi-grid">
      ${kpiCard('総人口', man10(POPULATION[y]), '万人', `前年比 ${popDelta}（10月1日現在）`)}
      ${kpiCard('出生数', (VITAL[y].births / 10000).toFixed(1), '万人', `前年比 ${birthDelta}`)}
      ${kpiCard('死亡数', (VITAL[y].deaths / 10000).toFixed(1), '万人', `前年比 ${deathDelta}`)}
      ${kpiCard('名目GDP', ECONOMY[y].gdp.toFixed(1), '兆円', `前年比 ${gdpDelta}`)}
      ${kpiCard('消費者物価指数', signed(ECONOMY[y].cpi, '%'), '', '前年比・総合指数')}
      ${kpiCard('完全失業率', ECONOMY[y].unemp.toFixed(1), '%', '年平均')}
    </div>
    ${yearNote(y)}
  </section>
  <section class="card">
    <h2>総人口の推移（2020〜2024年）</h2>
    <p>総人口は14年連続で減少しています。2024年は1億2380万人で、前年より55万人少なくなりました。</p>
    ${lineChart(popPoints, { unit: '万人', color: '#21406b' })}
    <p class="src">出典：総務省統計局「人口推計」（各年10月1日現在）</p>
  </section>
  <section class="card">
    <h2>人口の多い都道府県トップ10（2024年）</h2>
    <p>東京都が1,418万人で全国の11.5%を占めます。上位5都府県で全国の37.9%になります。</p>
    ${barChart(topBars, { unit: '万人' })}
    <p class="src">出典：総務省統計局「人口推計」（2024年10月1日現在）</p>
    <p><a class="btn" href="#/regions">地域のページで表を見る →</a></p>
  </section>`;
}

export function renderPopulation(state) {
  const y = state.year;
  const rows = YEARS.map((yr) => {
    const v = VITAL[yr];
    const nat = v.births - v.deaths;
    const cls = yr === y ? ' class="hl"' : '';
    return `<tr${cls}><th scope="row">${yr}年</th><td>${fmtNum(v.births)}</td><td>${fmtNum(v.deaths)}</td>`
      + `<td>${signed(nat, '')}</td><td>${v.tfr.toFixed(2)}</td></tr>`;
  }).join('');
  const a = AGE[y];
  const total = a.u15 + a.w + a.o65;
  const pct = state.ageMode === 'pct';
  const ageRows = [
    ['15歳未満', a.u15, (a.u15 / total) * 100],
    ['15〜64歳', a.w, (a.w / total) * 100],
    ['65歳以上', a.o65, (a.o65 / total) * 100],
  ].map(([label, count, share]) =>
    `<tr><th scope="row">${label}</th><td>${pct ? share.toFixed(1) + '%' : man10(count) + '万人'}</td></tr>`).join('');
  return `
  <h1>人口</h1>
  <p class="lede">生まれてくる人より亡くなる人が多い状態が、18年続いています。</p>
  <section class="card">
    <h2>出生・死亡・自然増減（${y}年）</h2>
    <table>
      <thead><tr><th scope="col">年</th><th scope="col">出生数</th><th scope="col">死亡数</th><th scope="col">自然増減</th><th scope="col">合計特殊出生率</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="src">出典：厚生労働省「人口動態統計」（確定数・日本人）。自然増減は出生数から死亡数を引いたものです。2024年の出生数68万6,173人は、調査開始以来の最少です。</p>
  </section>
  <section class="card">
    <h2>年齢構成（${y}年）</h2>
    <div class="seg" role="group" aria-label="表示の切り替え">
      <button type="button" data-action="age-mode" data-mode="pct" class="${pct ? 'on' : ''}" aria-pressed="${pct}">割合で見る</button>
      <button type="button" data-action="age-mode" data-mode="count" class="${!pct ? 'on' : ''}" aria-pressed="${!pct}">人数で見る</button>
    </div>
    ${ageStack(a.u15, a.w, a.o65, total)}
    <table class="narrow">
      <thead><tr><th scope="col">年齢区分</th><th scope="col">${pct ? '割合' : '人数'}</th></tr></thead>
      <tbody>${ageRows}</tbody>
    </table>
    <p class="src">出典：総務省統計局「人口推計」（${y}年10月1日現在）。15歳未満の割合は過去最低、65歳以上の割合は過去最高を更新し続けています。</p>
  </section>`;
}

export function renderEconomy(state) {
  const y = state.year;
  const gdpPoints = YEARS.map((yr) => ({ x: String(yr), y: ECONOMY[yr].gdp }));
  const defs = [
    ['gdp', '名目GDP', '兆円', (v) => v.toFixed(1)],
    ['real', '実質GDP成長率', '%', (v) => signed(v, '')],
    ['cpi', '消費者物価指数（前年比）', '%', (v) => signed(v, '')],
    ['unemp', '完全失業率', '%', (v) => v.toFixed(1)],
    ['trade', '貿易収支', '兆円', (v) => signed(v, '')],
    ['current', '経常収支', '兆円', (v) => signed(v, '')],
    ['reserves', '外貨準備高（年末）', '億ドル', (v) => fmtNum(v)],
  ];
  const rows = defs.map(([key, label, unit, fmt]) => {
    const cells = YEARS.map((yr) => {
      const cls = yr === y ? ' class="hl"' : '';
      return `<td${cls}>${fmt(ECONOMY[yr][key])}</td>`;
    }).join('');
    return `<tr><th scope="row">${label}<span class="unit">${unit}</span></th>${cells}</tr>`;
  }).join('');
  const head = YEARS.map((yr) => `<th scope="col"${yr === y ? ' class="hl"' : ''}>${yr}年</th>`).join('');
  return `
  <h1>経済</h1>
  <p class="lede">名目GDPは2024年に初めて600兆円を超えました。物価と賃金がともに上がる時代に入っています。</p>
  <section class="card">
    <h2>名目GDPの推移（兆円）</h2>
    ${lineChart(gdpPoints, { unit: '兆円', color: '#21406b' })}
    <p class="src">出典：内閣府「国民経済計算」</p>
  </section>
  <section class="card">
    <h2>経済の主な指標（2020〜2024年）</h2>
    <p>色のついた列が、いま選んでいる${y}年です。上の年セレクタで切り替えられます。</p>
    <table>
      <thead><tr><th scope="col">指標</th>${head}</tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="src">出典：内閣府「国民経済計算」、総務省統計局「消費者物価指数」「労働力調査」、財務省「貿易統計」「国際収支統計」、日本銀行。貿易収支は通関ベース、経常収支と外貨準備高は円・ドル建ての公表値です。</p>
  </section>`;
}

export function renderHealth(state) {
  const y = state.year;
  const malePoints = YEARS.map((yr) => ({ x: String(yr), y: HEALTH[yr].male }));
  const femalePoints = YEARS.map((yr) => ({ x: String(yr), y: HEALTH[yr].female }));
  const rows = YEARS.map((yr) => {
    const h = HEALTH[yr];
    const cls = yr === y ? ' class="hl"' : '';
    return `<tr${cls}><th scope="row">${yr}年</th><td>${h.male.toFixed(2)}歳</td><td>${h.female.toFixed(2)}歳</td><td>${h.imr.toFixed(1)}</td></tr>`;
  }).join('');
  const docRows = Object.entries(DOCTORS).map(([yr, d]) =>
    `<tr><th scope="row">${yr}年</th><td>${fmtNum(d.count)}人</td><td>${d.per100k.toFixed(1)}人</td></tr>`).join('');
  const causeRows = CAUSES_2024.map((c) =>
    `<tr><th scope="row">${c.cause}</th><td>${c.deaths === null ? '—' : fmtNum(c.deaths) + '人'}</td><td>${c.share.toFixed(1)}%</td></tr>`).join('');
  const causeBars = CAUSES_2024.map((c) => ({ label: c.cause.replace('（がん）', ''), value: c.share }));
  return `
  <h1>健康</h1>
  <p class="lede">日本の平均寿命は世界でもっとも長い水準にあります。女性は40年連続で世界1位です。</p>
  <section class="card">
    <h2>平均寿命と乳児死亡率</h2>
    <table>
      <thead><tr><th scope="col">年</th><th scope="col">男性の平均寿命</th><th scope="col">女性の平均寿命</th><th scope="col">乳児死亡率（出生1,000対）</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="src">出典：厚生労働省「簡易生命表」「人口動態統計」。色のついた行が、いま選んでいる${y}年です。</p>
  </section>
  <div class="two-col">
    <section class="card">
      <h2>男性の平均寿命（歳）</h2>
      ${lineChart(malePoints, { unit: '歳', color: '#21406b' })}
    </section>
    <section class="card">
      <h2>女性の平均寿命（歳）</h2>
      ${lineChart(femalePoints, { unit: '歳', color: '#c8452c' })}
    </section>
  </div>
  <section class="card">
    <h2>医師の数</h2>
    <table class="narrow">
      <thead><tr><th scope="col">年</th><th scope="col">医師数</th><th scope="col">人口10万人当たり</th></tr></thead>
      <tbody>${docRows}</tbody>
    </table>
    <p class="src">出典：厚生労働省「医師・歯科医師・薬剤師統計」。この調査は2年に1度のため、2020年と2022年の値を載せています。</p>
  </section>
  <section class="card">
    <h2>死因の上位3つ（2024年）</h2>
    ${barChart(causeBars, { unit: '%', max: 25, color: '#21406b' })}
    <table class="narrow">
      <thead><tr><th scope="col">死因</th><th scope="col">死亡数</th><th scope="col">死亡総数に占める割合</th></tr></thead>
      <tbody>${causeRows}</tbody>
    </table>
    <p class="src">出典：厚生労働省「人口動態統計」（確定数）。がんによる死亡は38万4,111人で、死亡総数の23.9%を占めます。</p>
  </section>`;
}

export function renderEducation(state) {
  const diff = state.pisaMode === 'diff';
  const groups = Object.values(PISA).map((s) => ({
    label: s.label, a: diff ? Math.round((s.jp - s.oecd) * 10) / 10 : s.jp, b: diff ? 0 : s.oecd,
  }));
  const rankChips = Object.values(PISA).map((s) =>
    `<li><strong>${s.label}</strong> — 日本 ${s.jp}点（OECD加盟国中${s.rankOecd}位・参加81か国・地域中${s.rankAll}位）</li>`).join('');
  const trendRows = ['math', 'reading', 'science'].map((key) => {
    const s = PISA[key];
    const t18 = PISA_TREND[2018][key];
    const t22 = PISA_TREND[2022][key];
    return `<tr><th scope="row">${s.label}</th><td>${t18}点</td><td>${t22}点</td><td>${signed(t22 - t18, '点')}</td></tr>`;
  }).join('');
  return `
  <h1>教育</h1>
  <p class="lede">15歳の学力は、数学・読解力・科学の3分野すべてで世界トップレベルです。</p>
  <section class="card">
    <h2>PISA 2022 — 日本とOECD平均</h2>
    <div class="seg" role="group" aria-label="表示の切り替え">
      <button type="button" data-action="pisa-mode" data-mode="score" class="${!diff ? 'on' : ''}" aria-pressed="${!diff}">平均得点で見る</button>
      <button type="button" data-action="pisa-mode" data-mode="diff" class="${diff ? 'on' : ''}" aria-pressed="${diff}">OECD平均との差で見る</button>
    </div>
    ${groupedBars(groups, [
      { label: diff ? '日本とOECD平均の差' : '日本', color: '#21406b' },
      { label: diff ? 'OECD平均（基準＝0）' : 'OECD平均', color: '#c8452c' },
    ], { unit: diff ? '点' : '点' })}
    <ul class="chips">${rankChips}</ul>
    <p class="src">出典：OECD「PISA 2022」（文部科学省まとめ）。対象は義務教育修了段階の15歳で、81の国・地域が参加しました。調査は3年ごとに行われます。</p>
  </section>
  <section class="card">
    <h2>日本の平均得点の変化（2018年 → 2022年）</h2>
    <table class="narrow">
      <thead><tr><th scope="col">分野</th><th scope="col">2018年</th><th scope="col">2022年</th><th scope="col">変化</th></tr></thead>
      <tbody>${trendRows}</tbody>
    </table>
    <p class="src">出典：OECD「PISA」。2018年調査と比べ、OECDの平均得点が下がる中で、日本は3分野すべてで平均得点が上がりました。</p>
  </section>
  <section class="card">
    <h2>大学進学率（2024年）</h2>
    <p class="big-stat">${UNIV_RATE_2024.toFixed(1)}<span>%</span></p>
    <p>18歳人口のうち大学に進学した人の割合で、過去最高になりました。</p>
    <p class="src">出典：文部科学省「学校基本調査」。</p>
  </section>`;
}

export function renderRegions(state) {
  const q = state.regionQuery.trim();
  const total = POPULATION[2024];
  let list = PREFECTURES.map((p, i) => ({ ...p, rank: i + 1, share: (p.pop / total) * 100 }));
  if (q) list = list.filter((p) => p.name.includes(q));
  const dir = state.regionDir === 'asc' ? 1 : -1;
  const key = state.regionSort;
  list = [...list].sort((a, b) => {
    if (key === 'name') return dir * a.name.localeCompare(b.name, 'ja');
    if (key === 'share') return dir * (a.share - b.share);
    return dir * (a.pop - b.pop);
  });
  const sortBtn = (sortKey, label) => {
    const active = key === sortKey;
    const arrow = active ? (state.regionDir === 'asc' ? ' ↑' : ' ↓') : '';
    return `<button type="button" data-action="region-sort" data-sort="${sortKey}" class="${active ? 'on' : ''}">${label}${arrow}</button>`;
  };
  const rows = list.map((p) =>
    `<tr><th scope="row">${p.rank}位</th><td>${p.name}</td><td>${fmtNum(p.pop * 1000)}人</td><td>${p.share.toFixed(1)}%</td></tr>`).join('');
  const bars = list.map((p) => ({ label: p.name, value: Math.round(p.pop / 10) }));
  return `
  <h1>地域</h1>
  <p class="lede">人口の多い都道府県トップ10です。探したい県の名前を入れて絞り込めます。</p>
  <section class="card">
    <h2>都道府県トップ10（2024年10月1日現在）</h2>
    <div class="controls">
      <label>県名で探す <input id="pref-search" type="search" value="${escHtml(state.regionQuery)}" placeholder="例：東京" aria-label="県名で探す"></label>
      <div class="seg" role="group" aria-label="並べ替え">
        ${sortBtn('pop', '人口順')}
        ${sortBtn('name', '名前順')}
        ${sortBtn('share', 'シェア順')}
      </div>
    </div>
    ${list.length === 0
      ? '<p>「' + escHtml(q) + '」にあてはまる都道府県は、トップ10の中にありません。</p>'
      : `<table>
        <thead><tr><th scope="col">順位</th><th scope="col">都道府県</th><th scope="col">人口</th><th scope="col">全国に占める割合</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      ${barChart(bars, { unit: '万人' })}`}
    <p class="src">出典：総務省統計局「人口推計」（2024年10月1日現在・総人口）。人口は千人単位の公表値をそのまま使っています。</p>
  </section>`;
}

export function renderSources() {
  const items = SOURCES.map((s) => `<li><strong>${s.name}</strong><br>${s.note}</li>`).join('');
  return `
  <h1>出典</h1>
  <p class="lede">このサイトの数字は、すべて下の公表資料から取っています。サイト内で作った数字はありません。</p>
  <section class="card">
    <h2>使った公表資料</h2>
    <ol class="sources">${items}</ol>
  </section>
  <section class="card">
    <h2>数字の読み方</h2>
    <ul class="notes">
      <li>人口は各年10月1日現在の総人口（外国人を含みます）です。</li>
      <li>出生数・死亡数・合計特殊出生率は、日本人の確定数です。速報値とは少し異なります。</li>
      <li>平均寿命は、その年の死亡状況がこのまま続くと仮定したときの、0歳の平均余命です。</li>
      <li>医師数は2年に1度の調査のため、2020年と2022年の値だけを載せています。</li>
      <li>割合は公表値の丸めのため、合計が100.0%にならないことがあります。</li>
    </ul>
  </section>
  <section class="card">
    <h2>このサイトについて</h2>
    <p>Japan in Numbers は、日本の公的統計をひと目で読めるように並べたサイトです。静的なファイルだけで動き、ネットワークにはつなぎません。デザインと文章はこのサイトのために作ったもので、どの公的サイトの見た目も借りていません。</p>
  </section>`;
}
