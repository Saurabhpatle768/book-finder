import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar.jsx";
import BookList from "./components/BookList.jsx";
import FavoritesBar from "./components/FavoritesBar.jsx";
import "./styles/index.css";

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favorites") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const search = async (q = query, reset = true) => {
    if (!q || !q.trim()) {
      setError("Please enter a book title or author.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const pageSize = 20;
      const offset = reset ? 0 : books.length;
      const res = await fetch(
        `https://openlibrary.org/search.json?q=${encodeURIComponent(
          q
        )}&limit=${pageSize}&offset=${offset}`
      );
      const data = await res.json();
      const items = (data.docs || []).map((d) => ({
        id: d.key,
        title: d.title,
        authors: d.author_name,
        year: d.first_publish_year,
        cover_i: d.cover_i,
        publisher: d.publisher,
        subject: d.subject,
        isbn: d.isbn,
      }));
      if (reset) {
        setBooks(items);
        setPage(1);
      } else {
        setBooks((prev) => [...prev, ...items]);
        setPage((p) => p + 1);
      }
      if ((items || []).length === 0 && reset) setError("No results found.");
    } catch (e) {
      console.error(e);
      setError("Search failed — check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => search(query, false);

  const toggleFavorite = (book) => {
    setFavorites((prev) => {
      const exists = prev.find((f) => f.id === book.id);
      if (exists) return prev.filter((f) => f.id !== book.id);
      const toAdd = {
        id: book.id,
        title: book.title,
        authors: book.authors,
      };
      return [toAdd, ...prev];
    });
  };

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-inner">
          <h1 className="brand">📚 Book Finder</h1>
          <p className="lead">Search millions of books — powered by Open Library</p>
          <SearchBar
            value={query}
            onChange={setQuery}
            onSearch={() => search(query, true)}
            loading={loading}
          />
        </div>
      </header>

      <FavoritesBar favorites={favorites} onRemove={(id) => setFavorites(prev => prev.filter(f => f.id !== id))} />

      <main className="container">
        {error && <div className="msg error">{error}</div>}
        {loading && <div className="msg info">Loading results…</div>}
        <BookList books={books} onLoadMore={loadMore} onToggleFav={toggleFavorite} />
      </main>

      <footer className="footer">
        <span>Open Library • Premium UI</span>
      </footer>
    </div>
  );
}