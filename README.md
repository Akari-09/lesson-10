# lesson-10-start（TENKI VIEWER）

WebアプリケーションI 第10回「ブラウザにデータを残す」の教材です。
第9回の TENKI VIEWER に「お気に入り」を付け、localStorage に保存して、再読み込みしても残るようにします。

## 起動のしかた

```bash
git clone https://github.com/mafy55/lesson-10-start.git
cd lesson-10-start
npm ci
npm run dev
```

表示された `Local:` のURL（`http://localhost:5173/` など）をブラウザで開きます。

- 前回までのフォルダの中で `git clone` しないでください（1つ上のフォルダで実行します）。
- 前回のサーバーが動いたままのときは、ターミナルで `Ctrl＋C` を押して止めてから起動してください。
- Node.js は 22.22.0 以上が必要です（`node -v` で確認できます）。

## 今日編集するファイル

| ファイル | 書くこと |
|---|---|
| `src/pages/HomePage.jsx` | ★1〜★4（4か所） |

★の番号は書く順です（ファイルの上からの順ではありません）。ほかのファイルは書き換えません。

## 保存したデータを見る・消す

DevTools の Application タブ → Local Storage → `http://localhost:5173` を開くと、キー `tenki-favorites` に保存した値が見えます。
画面が真っ白になって戻らないときは、ここでキーを消してから再読み込みしてください。

## ファイル構成

```text
src/
├── main.jsx               BrowserRouter・StrictMode
├── App.jsx                / と /weather/:code
├── config.js              データの取得先（気象庁／保存版の切り替え）
├── pages/
│   ├── HomePage.jsx       ★1〜★4 お気に入りの保存と読み出し
│   └── WeatherPage.jsx    天気予報のページ（第9回の完成版）
├── components/
│   └── RegionList.jsx     地域のカードと☆ボタン
├── utils/
│   └── format.js          日付を「12月9日」の形にする関数
└── data/
    └── regions.json       地域名とエリアコード（4件）
public/
└── forecast/              気象庁JSONの保存版（通信できないとき用）
```

## 気象庁に接続できないとき

指示があったときだけ、`src/config.js` の `useLiveData` を `false` に変えて保存します。
`public/forecast/` の保存版を読むようになり、画面に「学習用サンプルデータを表示しています」と出ます。
今日の★は一覧のページなので、天気のページが表示できなくても実習は進められます。

## データについて

- 気象庁の予報データ（JSON）は、気象庁のサイトが表示に使っているデータです。予告なく形が変わることがあります。
- 気象庁ホームページのコンテンツは、公共データ利用規約（第1.0版）に基づいて利用しています。画面には出典を表示しています。
