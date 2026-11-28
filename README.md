# Japan in Numbers — 日本の統計を、ひと目で。

[![make.fun bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/myutan876/japan-in-numbers/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/myutan876/japan-in-numbers/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

日本の人口・経済・健康・教育・地域の公的統計を、出典つきでひと目で読めるサイトです。
静的なファイルだけで動き、ネットワークにはつなぎません。

## 内容

- **ホーム** — 年セレクタ（2020〜2024年）と6枚のKPI、総人口の推移チャート、都道府県トップ10の棒グラフ
- **人口** — 出生・死亡・自然増減の表、年齢構成の割合／人数切り替え
- **経済** — GDP、物価、失業、貿易収支、経常収支、外貨準備高の表と推移チャート
- **健康** — 男女別の平均寿命、乳児死亡率、医師数、死因の上位3つ
- **教育** — PISA 2022（日本とOECD平均の比較）、2018年からの変化、大学進学率
- **地域** — 都道府県トップ10の検索・並べ替え表と棒グラフ
- **出典** — 使った公表資料の一覧と数字の読み方

## 数字の出どころ

総務省統計局「人口推計」「国勢調査」「消費者物価指数」「労働力調査」、
厚生労働省「人口動態統計」「簡易生命表」「医師・歯科医師・薬剤師統計」、
内閣府「国民経済計算」、財務省「貿易統計」「国際収支統計」、
日本銀行、文部科学省「学校基本調査」、OECD「PISA 2022」。
詳しくはサイト内の「出典」ページをご覧ください。

## 動かし方

```sh
node serve.ts
```

`http://localhost:8080` を開くとサイトが表示されます。

## 提出プログラム

`main.ts`（Node 22、標準ライブラリのみ）が `app/` と `screenshots/` を
`/output` にコピーし、`vendor/makefun-frontend.ts` の `buildDossier` で
`/output/dossier.json` を書きます。

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## ライセンス

MIT License — `LICENSE` をご覧ください。
