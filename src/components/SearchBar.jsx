import React from "react";
import { FaSearch } from "react-icons/fa";

export default function SearchBar({ value, onChange, onSearch, loading }) {
  return (
    <div className="searchbar">
      <input
        aria-label="Search books"
        placeholder="Search by title, author, ISBN..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
      />
      <button className="btn primary" onClick={onSearch} disabled={loading}>
        <FaSearch />
        <span className="btn-text">{loading ? "Searching..." : "Search"}</span>
      </button>
    </div>
  );
}