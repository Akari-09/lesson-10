import { useState } from "react";
import RegionList from "../components/RegionList";
import regions from "../data/regions.json";

// localStorage に保存するときの名前（キー）
const STORAGE_KEY = "tenki-favorites";

// 保存しておいたお気に入りを読み出す
function loadFavorites() {
  // ★2 保存しておいた文字列を読み出す（今は何も読んでいない）

  const saved = localStorage.getItem(STORAGE_KEY);


  // まだ何も保存していないときは、空の配列にする
  if (saved === null) {
    return [];
  }

  // ★3 文字列を配列に戻す（今は空の配列を返している）
  return JSON.parse(saved);
}

function HomePage() {
  // ★4 最初の値を、保存しておいたお気に入りにする（今は空の配列）
  const [favorites, setFavorites] = useState(loadFavorites);

  function toggleFavorite(code) {
    // お気に入りにあれば外し、なければ足した、新しい配列を作る
    const next = favorites.includes(code)
      ? favorites.filter((item) => item !== code)
      : [...favorites, code];
    setFavorites(next);

    // ★1 新しいお気に入り（next）を保存する
   localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  return (
    <main className="app">
      <header className="app-header">
        <p className="brand">TENKI VIEWER</p>
        <h1>地域を選ぶ</h1>
        <p className="lead">お気に入り：{favorites.length}件</p>
      </header>

      <RegionList
        regions={regions}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />
    </main>
  );
}

export default HomePage;
