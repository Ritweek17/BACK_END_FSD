import { useEffect, useState } from "react";
import "./App.css";

const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return "";
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** index).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
}

function formatDate(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function buildUrl(relativePath) {
  return API_BASE ? `${API_BASE}${relativePath}` : relativePath;
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  // Debounce filename search requests
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 200);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch notes from Express backend
  useEffect(() => {
    let cancelled = false;

    async function loadNotes() {
      setLoading(true);
      setError("");
      try {
        const trimmed = debouncedQuery.trim();
        const endpoint = trimmed
          ? `/api/notes/search?q=${encodeURIComponent(trimmed)}`
          : "/api/notes";
        const response = await fetch(buildUrl(endpoint));
        if (!response.ok) {
          throw new Error(`Server returned HTTP ${response.status}`);
        }
        const data = await response.json();
        if (!cancelled) {
          setNotes(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.message ||
              "Unable to reach the Notes API backend. Ensure the Express server is running on port 5002."
          );
          setNotes([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadNotes();
    return () => {
      cancelled = true;
    };
  }, [debouncedQuery, retryCount]);

  const isFiltering = Boolean(debouncedQuery.trim());

  return (
    <div className="portal-shell">
      <header className="portal-header">
        <div className="container header-inner">
          <div>
            <p className="eyebrow">FSD Workshop-I · MERN Assignment 4</p>
            <h1 className="title">FSD Notes Portal</h1>
            <p className="subtitle">
              Search lecture and lab PDF notes by filename and download them directly.
            </p>
          </div>
          <span className="count-badge" aria-live="polite">
            {loading ? "Loading..." : `${notes.length} ${notes.length === 1 ? "PDF" : "PDFs"}`}
          </span>
        </div>
      </header>

      <main className="container main-content">
        <section className="search-section" aria-label="Search notes">
          <label htmlFor="notes-search" className="sr-only">
            Search PDF notes by filename
          </label>
          <input
            id="notes-search"
            type="search"
            className="search-input"
            placeholder="Search notes by filename (e.g., MongoDB, GraphQL, Docker)..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            autoComplete="off"
          />
          {searchQuery && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setSearchQuery("")}
            >
              Clear
            </button>
          )}
        </section>

        {error && (
          <div className="state-card error-card" role="alert">
            <p>{error}</p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setRetryCount((c) => c + 1)}
            >
              Retry
            </button>
          </div>
        )}

        {!error && loading && (
          <div className="state-card" role="status">
            <p>Fetching PDF notes...</p>
          </div>
        )}

        {!error && !loading && notes.length === 0 && (
          <div className="state-card">
            <p className="empty-title">No matching PDF notes found</p>
            <p className="empty-subtitle">
              {isFiltering
                ? `No files matched "${debouncedQuery.trim()}".`
                : "Add PDF files inside backend/notes to display them here."}
            </p>
          </div>
        )}

        {!error && !loading && notes.length > 0 && (
          <ul className="notes-list" aria-label="Available PDF notes">
            {notes.map((note) => (
              <li key={note.filename} className="note-card">
                <div className="note-info">
                  <span className="pdf-badge">PDF</span>
                  <div>
                    <h2 className="note-name">{note.filename}</h2>
                    <p className="note-meta">
                      {formatBytes(note.size)}
                      {note.updatedAt ? ` · Updated ${formatDate(note.updatedAt)}` : ""}
                    </p>
                  </div>
                </div>
                <div className="note-actions">
                  <a
                    href={buildUrl(note.previewUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    Preview
                  </a>
                  <a
                    href={buildUrl(note.downloadUrl)}
                    download={note.filename}
                    className="btn btn-primary"
                  >
                    Download PDF
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
