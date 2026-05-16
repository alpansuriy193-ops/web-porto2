export default function MovieCard({ movie, onSelect }) {
  const posterStyle = movie.poster
    ? { backgroundImage: `linear-gradient(180deg, transparent 25%, rgba(0,0,0,.86)), url(${movie.poster})` }
    : { background: movie.fallback };

  return (
    <button
      type="button"
      onClick={() => onSelect(movie)}
      className="group relative aspect-video overflow-hidden rounded bg-zinc-900 text-left shadow-lg transition duration-200 hover:z-10 hover:scale-105 hover:shadow-cinematic focus:outline-none focus:ring-2 focus:ring-white/80"
      style={posterStyle}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
      <div className="absolute bottom-3 left-3 right-3 translate-y-1 transition duration-200 group-hover:translate-y-0">
        <span className="mb-2 grid h-8 w-8 place-items-center rounded-full border border-white/70 bg-black/45 text-xs opacity-0 transition group-hover:opacity-100">
          ▶
        </span>
        <h3 className="truncate text-sm font-extrabold text-white md:text-base">{movie.title}</h3>
        <div className="mt-1 flex gap-2 text-xs font-bold text-emerald-300 opacity-0 transition group-hover:opacity-100">
          <span>{movie.match}</span>
          <span>{movie.genre}</span>
        </div>
      </div>
    </button>
  );
}
