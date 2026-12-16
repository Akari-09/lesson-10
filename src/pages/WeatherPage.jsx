import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import regions from "../data/regions.json";
import { forecastBaseUrl, useLiveData } from "../config";
import { formatDate, formatDateTime } from "../utils/format";

function WeatherPage() {
  // ★1 URLから code を取り出す
  const { code } = useParams();

  const region = regions.find((item) => item.code === code);
  const [forecast, setForecast] = useState(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // 一覧にない地域なら、取りに行かない
    if (!regions.some((item) => item.code === code)) {
      return;
    }

    async function loadForecast() {
      try {
        // ★2 URLを組み立てて、fetch で取りに行く
        const response = await fetch(`${forecastBaseUrl}/${code}.json`);

        // 正しく取得できたかを確かめる。できなかったら、エラーの画面にする
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        // ★3 届いたデータをJSONとして読み、forecast に入れる
        const data = await response.json();
        setForecast(data);
      } catch (error) {
        console.error(error);
        setHasError(true);
      }
    }

    loadForecast();
  }, [code]);

  if (!region) {
    return (
      <main className="app">
        <nav className="page-nav">
          <Link to="/">← 一覧へ戻る</Link>
        </nav>
        <h1>地域が見つかりません</h1>
      </main>
    );
  }

  if (hasError) {
    return (
      <main className="app">
        <nav className="page-nav">
          <Link to="/">← 一覧へ戻る</Link>
        </nav>
        <h1>{region.name}の天気予報</h1>
        <p className="message">天気予報を取得できませんでした。</p>
      </main>
    );
  }

  if (!forecast) {
    return (
      <main className="app">
        <nav className="page-nav">
          <Link to="/">← 一覧へ戻る</Link>
        </nav>
        <h1>{region.name}の天気予報</h1>
        <p className="message">読み込み中…</p>
      </main>
    );
  }

  // ★4 予報対象地域・先頭の予報の日付・先頭の予報の天気を取り出す
  const areaName = forecast[0].timeSeries[0].areas[0].area.name;
  const firstDate = forecast[0].timeSeries[0].timeDefines[0];
  const firstWeather = forecast[0].timeSeries[0].areas[0].weathers[0];

  return (
    <main className="app">
      <nav className="page-nav">
        <Link to="/">← 一覧へ戻る</Link>
      </nav>

      <header className="app-header">
        <p className="brand">TENKI VIEWER</p>
        <h1>{region.name}の天気予報</h1>
        <p className="lead">予報対象地域：{areaName}</p>
      </header>

      {!useLiveData && (
        <p className="sample-note">学習用サンプルデータを表示しています</p>
      )}

      <section className="card">
        <p className="label">{formatDate(firstDate)}</p>
        <p className="weather-text">{firstWeather}</p>
      </section>

      <footer className="credit">
        <p>
          {formatDateTime(forecast[0].reportDatetime)} {forecast[0].publishingOffice} 発表
        </p>
        <p>
          出典：
          <a
            href={`https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=${code}`}
            target="_blank"
            rel="noreferrer"
          >
            気象庁ホームページ（天気予報）
          </a>
        </p>
        <p>気象庁の予報データをもとに作成</p>
      </footer>
    </main>
  );
}

export default WeatherPage;
