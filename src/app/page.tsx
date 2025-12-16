
export default function Home() {
  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="bg-white/10 backdrop-blur-lg shadow-2xl rounded-3xl p-10 max-w-xl w-full text-center border border-white/20">
        <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent drop-shadow-lg animate-pulse">Movie Finder App</h1>
        <p className="mb-4 text-lg text-white/80 font-medium">
          Discover movies, add your favorites, and manage your watchlist.<br />
          <span className="text-cyan-300">Powered by TMDB & Next.js ISR</span>
        </p>
        <div className="mb-8 flex justify-center">
          <span className="px-6 py-2 rounded-full bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-blue-500 text-white font-extrabold text-xl shadow-lg tracking-wide animate-gradient-x border-2 border-white/20 drop-shadow-lg" style={{letterSpacing:'0.08em'}}>
            Created By Sheikh Sahel
          </span>
        </div>
        <div className="flex flex-col gap-4 items-center">
          <a href="/search" className="px-8 py-3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold shadow-lg hover:scale-105 hover:from-blue-500 hover:to-cyan-400 transition-all duration-200">🎬 Start Searching</a>
          <div className="flex gap-4 mt-2">
            <a href="/favorites" className="px-5 py-2 rounded-full bg-white/20 text-cyan-200 font-semibold hover:bg-cyan-400/30 hover:text-white transition-all duration-200">❤️ Favorites</a>
            <a href="/watchlist" className="px-5 py-2 rounded-full bg-white/20 text-purple-200 font-semibold hover:bg-purple-400/30 hover:text-white transition-all duration-200">⭐ Watchlist</a>
          </div>
        </div>
      </div>
    </div>
  );
}
