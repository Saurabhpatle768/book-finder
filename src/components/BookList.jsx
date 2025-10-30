import React from "react";
import BookCard from "./BookCard.jsx";

export default function BookList({ books = [], onLoadMore, onToggleFav }) {
  return (
    <section>
      {books.length === 0 ? (
        <div className="empty">Try a search above to find books.</div>
      ) : (
        <>
          <div className="grid">
            {books.map((b) => (
              <BookCard key={b.id} item={b} onToggleFav={onToggleFav} />
            ))}
          </div>

          <div className="actions">
            <button className="btn outline" onClick={onLoadMore}>
              Load more
            </button>
          </div>
        </>
      )}
    </section>
  );
}