import React from "react";

function coverUrl(cover_i) {
  return cover_i ? `https://covers.openlibrary.org/b/id/${cover_i}-L.jpg` : null;
}

export default function BookModal({ item, onClose }) {
  const { title, authors, year, cover_i, publisher, subject } = item;
  const cover = coverUrl(cover_i);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-grid">
          <div className="modal-left">
            {cover ? <img src={cover} alt={title} /> : <div className="no-cover big">No cover</div>}
          </div>

          <div className="modal-right">
            <h2>{title}</h2>
            <p className="muted">{(authors || []).join(", ") || "Unknown"}</p>
            <p><strong>First published:</strong> {year || "N/A"}</p>
            {publisher && <p><strong>Publisher:</strong> {(publisher || []).slice(0,3).join(", ")}</p>}
            {subject && <p className="tags">{(subject||[]).slice(0,6).map(s => <span key={s} className="tag">{s}</span>)}</p>}
            <p className="muted small">Data source: Open Library</p>
          </div>
        </div>
      </div>
    </div>
  );
}