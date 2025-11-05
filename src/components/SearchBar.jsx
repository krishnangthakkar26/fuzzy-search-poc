import React, { useState, useEffect, useRef } from "react";
import Fuse from "fuse.js";
import { artData } from "../data/artData";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const listRef = useRef(null);

  const fuse = new Fuse(artData, {
    keys: ["title"],
    threshold: 0.3,
  });

  const handleSearch = (value) => {
    setQuery(value);
    setActiveIndex(-1);

    if (!value.trim() || value.length < 3) {
      setSuggestions([]);
      return;
    }

    const fuzzyMatches = fuse.search(value).map((res) => res.item.title);
    const predictiveMatches = artData
      .map((d) => d.title)
      .filter((t) => t.toLowerCase().startsWith(value.toLowerCase()))
      .slice(0, 8);

    const combined = [...new Set([...predictiveMatches, ...fuzzyMatches])];
    setSuggestions(combined);
  };

  const handleSuggestionClick = (text) => {
    setQuery(text);
    setSuggestions([]);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev > 0 ? prev - 1 : suggestions.length - 1
      );
    } else if (e.key === "Enter") {
      if (activeIndex >= 0) {
        setQuery(suggestions[activeIndex]);
        setSuggestions([]);
      }
    } else if (e.key === "Escape") {
      setSuggestions([]);
    }
  };

  useEffect(() => {
    if (listRef.current && activeIndex >= 0) {
      const activeItem = listRef.current.children[activeIndex];
      if (activeItem) {
        activeItem.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }
    }
  }, [activeIndex]);

  // ✅ Highlight matching text like Google
  const highlightMatch = (text, query) => {
    if (!query) return text;
    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${safeQuery})`, "gi");
    const parts = text.split(regex);

    return parts.map((part, i) =>
      regex.test(part) ? (
        <span key={i} style={{ fontWeight: 600, color: "#000" }}>
          {part}
        </span>
      ) : (
        <span key={i} style={{ color: "#555" }}>
          {part}
        </span>
      )
    );
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #e0c3fc, #8ec5fc)",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <h1 style={{ color: "#4B0082", marginBottom: "10px", fontSize: "2.5rem" }}>
        🎨 Art Workshop
      </h1>
      <p
        style={{
          color: "#333",
          marginBottom: "20px",
          maxWidth: "600px",
          textAlign: "center",
          lineHeight: "1.5",
        }}
      >
        Type something like <b>"How to start"</b>, <b>"painting"</b>,{" "}
        <b>"drawing"</b>, <b>"clay"</b>, <b>"art"</b>, <b>"kids"</b>, or{" "}
        <b>"modern"</b>.
      </p>

      <div style={{ position: "relative", width: "400px" }}>
        <input
          type="text"
          placeholder="Search art topics..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{
            padding: "14px 18px",
            width: "100%",
            borderRadius: "25px",
            border: "1px solid #aaa",
            fontSize: "16px",
            outline: "none",
            boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
            transition: "box-shadow 0.2s ease-in-out",
          }}
          onFocus={(e) =>
            (e.target.style.boxShadow = "0 0 10px rgba(128,0,255,0.3)")
          }
          onBlur={(e) => (e.target.style.boxShadow = "0 3px 8px rgba(0,0,0,0.1)")}
        />

        {suggestions.length > 0 && (
          <ul
            ref={listRef}
            style={{
              listStyle: "none",
              padding: "8px 0",
              margin: 0,
              position: "absolute",
              top: "50px",
              left: 0,
              width: "100%",
              background: "#fff",
              border: "1px solid #ddd",
              borderRadius: "10px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              zIndex: 100,
              maxHeight: "250px",
              overflowY: "auto",
            }}
          >
            {suggestions.map((item, i) => (
              <li
                key={i}
                onClick={() => handleSuggestionClick(item)}
                style={{
                  padding: "10px 15px",
                  cursor: "pointer",
                  background: i === activeIndex ? "#f0e6ff" : "transparent",
                  transition: "background 0.2s",
                  textAlign: "left",
                }}
              >
                {highlightMatch(item, query)}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
