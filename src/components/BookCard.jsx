import React, { useState } from "react";
import BookModal from "./BookModal.jsx";
import { FaHeart, FaRegHeart } from "react-icons/fa";

function coverUrl(cover_i) {
  return cover_i ? `https://covers.openlibrary.org/b/id/${cover_i}-L.jpg` : null;
}

export default function BookCard({ item, onToggleFav }) {
  const [open, setOpen] = useState(false);
  const { title, authors, year, cover_i } = item;
  const cover = coverUrl(cover_i);

  return (
    <>
      <article className="card">
        <div className="card-media" onClick={() => setOpen(true)}>
          {cover ? <img src={cover} alt={title} /> : <div className="no-cover">No cover</div>}
        </div>

        <div className="card-body">
          <h3 className="card-title">{title}</h3>
          <p className="card-sub">{(authors || []).slice(0, 2).join(", ") || "Unknown author"}</p>
          <div className="card-meta"> {year ? `First: ${year}` : ""} </div>

          <div className="card-actions">
            <button className="icon-btn" onClick={() => onToggleFav(item)} title="Toggle favorite">
              <FaRegHeart />
            </button>
            <button className="btn small" onClick={() => setOpen(true)}>Preview</button>
          </div>
        </div>
      </article>

      {open && <BookModal item={item} onClose={() => setOpen(false)} />}
    </>
  );
}