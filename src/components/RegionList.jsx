import { Link } from "react-router";

function RegionList({ regions, favorites, onToggleFavorite }) {
  return (
    <ul className="region-list">
      {regions.map((region) => {
        const isFavorite = favorites.includes(region.code);
        return (
          <li key={region.code} className="card">
            <h2>{region.name}</h2>
            <p className="card-text">エリアコード {region.code}</p>
            <div className="card-action">
              <Link to={`/weather/${region.code}`}>天気予報を見る</Link>
              <button
                type="button"
                className="favorite-button"
                aria-pressed={isFavorite}
                onClick={() => onToggleFavorite(region.code)}
              >
                {isFavorite ? "★ お気に入り" : "☆ お気に入りに追加"}
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default RegionList;
