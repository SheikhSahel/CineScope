"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { getMovieDetails } from "../tmdb";
import { searchMovies } from "../tmdb";

function saveToLocalStorage(key: string, movie: any) {
  const list = JSON.parse(localStorage.getItem(key) || "[]");
  if (!list.find((m: any) => m.id === movie.id)) {
    list.push(movie);
    localStorage.setItem(key, JSON.stringify(list));
  }
}

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalMovie, setModalMovie] = useState<any | null>(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState("");

  const handleMovieClick = async (movie: any) => {
    setShowModal(true);
    setModalLoading(true);
    setModalError("");
    setModalMovie(movie); // fallback info immediately
    try {
      const details = await getMovieDetails(movie.id.toString());
      setModalMovie(details);
    } catch (err: any) {
      setModalError("Failed to fetch movie details");
      // keep fallback info
    } finally {
      setModalLoading(false);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setModalMovie(null);
    setModalError("");
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await searchMovies(query);
      setResults(data.results || []);
    } catch (err: any) {
      setError("Failed to fetch movies");
    } finally {
      setLoading(false);
    }
  };

  const handleFavorite = (movie: any) => {
    saveToLocalStorage("favorites", movie);
    alert("Added to favorites!");
  };

  const handleWatchlist = (movie: any) => {
    saveToLocalStorage("watchlist", movie);
    alert("Added to watchlist!");
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="bg-white/10 backdrop-blur-lg shadow-xl rounded-2xl p-8 border border-white/20">
        <form onSubmit={handleSearch} className="flex gap-2 mb-6">
          <input
            className="flex-1 border-none rounded-lg px-4 py-2 bg-white/20 text-white placeholder:text-white/60 focus:ring-2 focus:ring-cyan-400 outline-none transition-all duration-200"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search for movies..."
          />
          <button className="bg-linear-to-r from-cyan-400 to-blue-500 text-white px-6 py-2 rounded-lg font-bold shadow hover:scale-105 transition-all duration-200" type="submit" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
        </form>
        {error && <div className="text-red-400 mb-2 text-center">{error}</div>}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {results.map(movie => (
            <li
              key={movie.id}
              className="rounded-2xl bg-white/5 border border-white/10 shadow-xl flex flex-col items-center p-4 gap-3 hover:scale-105 transition-transform duration-200 cursor-pointer"
              onClick={() => handleMovieClick(movie)}
            >
              {movie.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                  alt={movie.title}
                  className="rounded-xl w-full h-64 object-cover mb-2 shadow-lg border border-white/10"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-64 flex items-center justify-center bg-linear-to-br from-cyan-900 to-blue-900 rounded-xl text-white/40 text-6xl">🎬</div>
              )}
              <div className="font-bold text-xl text-cyan-200 text-center">{movie.title}</div>
              <div className="flex items-center gap-2 text-sm text-white/60">
                <span>📅 {movie.release_date || 'N/A'}</span>
                {movie.vote_average ? <span>⭐ {movie.vote_average.toFixed(1)}</span> : null}
              </div>
              <div className="text-sm mb-2 text-white/80 line-clamp-4 text-center">{movie.overview}</div>
              <div className="flex gap-2 mt-2">
                <button className="bg-linear-to-r from-green-400 to-emerald-500 text-white px-3 py-1 rounded-full font-semibold shadow hover:scale-110 transition-all duration-200" onClick={e => { e.stopPropagation(); handleFavorite(movie); }}>
                  ❤️ Favorite
                </button>
                <button className="bg-linear-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full font-semibold shadow hover:scale-110 transition-all duration-200" onClick={e => { e.stopPropagation(); handleWatchlist(movie); }}>
                  ⭐ Watchlist
                </button>
              </div>
            </li>
          ))}
        </ul>

        {/* Modal Popup for Movie Details (using Portal) */}
        {showModal && typeof window !== 'undefined' && createPortal(
          <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/70">
            <div className="bg-zinc-900 text-white rounded-2xl shadow-2xl max-w-lg w-full p-6 relative animate-fadeIn">
              <button
                className="absolute top-3 right-3 text-2xl text-white/60 hover:text-white/90"
                onClick={closeModal}
                aria-label="Close"
              >
                &times;
              </button>
              {modalLoading && (
                <div className="text-center py-12">Loading...</div>
              )}
              {modalError && (
                <div className="text-red-400 text-center py-4">{modalError}</div>
              )}
              {modalMovie && (
                <div className="flex flex-col items-center gap-4">
                  {modalMovie.poster_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w400${modalMovie.poster_path}`}
                      alt={modalMovie.title}
                      className="rounded-xl w-60 h-80 object-cover shadow-lg border border-white/10"
                    />
                  ) : (
                    <div className="w-60 h-80 flex items-center justify-center bg-linear-to-br from-cyan-900 to-blue-900 rounded-xl text-white/40 text-6xl">🎬</div>
                  )}
                  <div className="font-bold text-2xl text-cyan-200 text-center">{modalMovie.title}</div>
                  <div className="flex items-center gap-3 text-sm text-white/60">
                    <span>📅 {modalMovie.release_date || 'N/A'}</span>
                    {modalMovie.vote_average ? <span>⭐ {modalMovie.vote_average.toFixed(1)}</span> : null}
                    {modalMovie.runtime ? <span>⏱️ {modalMovie.runtime} min</span> : null}
                  </div>
                  <div className="text-base mb-2 text-white/90 text-center max-h-40 overflow-y-auto">{modalMovie.overview || 'No overview available.'}</div>
                  {modalMovie.genres && Array.isArray(modalMovie.genres) && modalMovie.genres.length > 0 && (
                    <div className="flex flex-wrap gap-2 justify-center mb-2">
                      {modalMovie.genres.map((g: any) => (
                        <span key={g.id || g.name} className="bg-cyan-700/40 px-2 py-1 rounded text-xs border border-cyan-400/30">{g.name}</span>
                      ))}
                    </div>
                  )}
                  {modalMovie.homepage && (
                    <a href={modalMovie.homepage} target="_blank" rel="noopener noreferrer" className="text-cyan-300 underline text-sm">Official Website</a>
                  )}
                  <div className="flex gap-2 mt-4">
                    <button className="bg-linear-to-r from-green-400 to-emerald-500 text-white px-4 py-2 rounded-full font-semibold shadow hover:scale-110 transition-all duration-200" onClick={() => handleFavorite(modalMovie)}>
                      ❤️ Favorite
                    </button>
                    <button className="bg-linear-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full font-semibold shadow hover:scale-110 transition-all duration-200" onClick={() => handleWatchlist(modalMovie)}>
                      ⭐ Watchlist
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
      </div>
    </div>
  );
}
