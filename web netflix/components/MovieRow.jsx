import MovieCard from "./MovieCard";

export default function MovieRow({ title, movies, onSelect }) {
  return (
    <section className="mb-9 pl-5 md:pl-12 lg:pl-16">
      <div className="mb-3 flex items-baseline gap-3 pr-5 md:pr-12 lg:pr-16">
        <h2 className="text-xl font-extrabold tracking-normal md:text-2xl">{title}</h2>
        <button className="translate-x-[-6px] text-sm font-bold text-sky-400 opacity-0 transition group-hover:opacity-100" type="button">
          Explore All
        </button>
      </div>
      <div className="scrollbar-none grid auto-cols-[72vw] grid-flow-col gap-2 overflow-x-auto overflow-y-visible pb-5 pr-5 md:auto-cols-[30vw] md:pr-12 lg:auto-cols-[18vw] lg:pr-16">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}
