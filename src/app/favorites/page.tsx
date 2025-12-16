"use client";
import { useEffect, useState } from "react";

export default function Favorites() {
  const [favorites, setFavorites] = useState<any[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const favs = localStorage.getItem("favorites");
    setFavorites(favs ? JSON.parse(favs) : []);
  }, []);

  if (!mounted) return null;

  const handleDelete = (id: number) => {
    const updated = favorites.filter(m => m.id !== id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="bg-white/10 backdrop-blur-lg shadow-2xl rounded-3xl p-10 max-w-xl w-full text-center border border-white/20">
        <h1 className="text-4xl font-extrabold mb-6 bg-gradient-to-r from-pink-400 via-red-400 to-yellow-400 bg-clip-text text-transparent drop-shadow-lg animate-pulse flex items-center justify-center gap-2">
          <span>❤️ Favorites</span>
        </h1>
        {favorites.length === 0 ? (
          <div className="text-white/80 text-lg font-medium">No favorite movies yet.</div>
        ) : (
          <ul className="space-y-6">
            {favorites.map(movie => (
              <li key={movie.id} className="p-4 rounded-xl bg-white/5 border border-white/10 shadow flex flex-col gap-1 items-center">
                <div className="font-bold text-xl text-pink-200 flex items-center gap-2">
                  <span>🎬</span> {movie.title}
                </div>
                <div className="text-sm text-white/60">{movie.release_date}</div>
                <button
                  className="mt-2 px-3 py-1 bg-red-500/80 hover:bg-red-600 text-white rounded-full text-xs font-semibold shadow"
                  onClick={() => handleDelete(movie.id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
