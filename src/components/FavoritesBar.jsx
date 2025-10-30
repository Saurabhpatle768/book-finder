import React from "react";

export default function FavoritesBar({ favorites = [], onRemove }) {
  if (!favorites || favorites.length === 0) return null;
  return (
    <div className="favorites">
      <div className="fav-inner">
        <strong>Favorites</strong>
        <div className="fav-list">
          {favorites.map(f => (
            <div className="fav-pill" key={f.id}>
              <span>{f.title}</span>
              <button onClick={() => onRemove(f.id)} className="pill-close">✕</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}