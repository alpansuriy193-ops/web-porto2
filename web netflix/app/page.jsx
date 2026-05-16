"use client";

import { useMemo, useState } from "react";
import MovieRow from "@/components/MovieRow";

const rows = [
  {
    title: "Trending Now",
    movies: [
      { id: 1, title: "Crimson Code", genre: "Action", match: "97% Match", fallback: "linear-gradient(135deg, #812626, #151515)" },
      { id: 2, title: "Northline", genre: "Drama", match: "Top 10", fallback: "linear-gradient(135deg, #1f5b62, #151515)" },
      { id: 3, title: "After Midnight", genre: "Thriller", match: "92% Match", fallback: "linear-gradient(135deg, #38316b, #151515)" },
      { id: 4, title: "Golden Hour", genre: "Romance", match: "New", fallback: "linear-gradient(135deg, #72561e, #151515)" },
      { id: 5, title: "Static Signal", genre: "Sci-Fi", match: "94% Match", fallback: "linear-gradient(135deg, #742f55, #151515)" },
      { id: 6, title: "Wild Province", genre: "Adventure", match: "HD", fallback: "linear-gradient(135deg, #315b31, #151515)" }
    ]
  },
  {
    title: "Popular Movies",
    movies: [
      { id: 7, title: "Last Harbor", genre: "Mystery", match: "Top Pick", fallback: "linear-gradient(135deg, #5b1d1d, #151515)" },
      { id: 8, title: "Blue Protocol", genre: "Action", match: "95% Match", fallback: "linear-gradient(135deg, #264b70, #151515)" },
      { id: 9, title: "The Long Table", genre: "Drama", match: "HD", fallback: "linear-gradient(135deg, #6b442d, #151515)" },
      { id: 10, title: "Forest Run", genre: "Survival", match: "89% Match", fallback: "linear-gradient(135deg, #2e3b28, #151515)" },
      { id: 11, title: "Neon Bridge", genre: "Sci-Fi", match: "New", fallback: "linear-gradient(135deg, #4b2d6b, #151515)" },
      { id: 12, title: "Cold Case Room", genre: "Crime", match: "91% Match", fallback: "linear-gradient(135deg, #5c5c5c, #151515)" }
    ]
  },
  {
    title: "Series Pilihan",
    movies: [
      { id: 13, title: "City of Ash", genre: "Thriller", match: "S2", fallback: "linear-gradient(135deg, #743e21, #151515)" },
      { id: 14, title: "Tidewalk", genre: "Drama", match: "96% Match", fallback: "linear-gradient(135deg, #23615b, #151515)" },
      { id: 15, title: "Red Archive", genre: "Mystery", match: "Limited", fallback: "linear-gradient(135deg, #77283b, #151515)" },
      { id: 16, title: "Signal Seven", genre: "Sci-Fi", match: "New", fallback: "linear-gradient(135deg, #2f5274, #151515)" },
      { id: 17, title: "Green District", genre: "Comedy", match: "HD", fallback: "linear-gradient(135deg, #53632e, #151515)" },
      { id: 18, title: "Night Counsel", genre: "Legal", match: "93% Match", fallback: "linear-gradient(135deg, #6b315f, #151515)" }
    ]
  }
];

const hero = {
  title: "Shadow City",
  year: "2026",
  age: "16+",
  seasons: "2 Season",
  description:
    "Seorang detektif muda membongkar jaringan rahasia di kota yang tidak pernah tidur, ketika setiap petunjuk justru menariknya semakin dekat ke masa lalunya sendiri.",
  image: ""
};

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);

  const filteredRows = useMemo(() => {
    if (!query.trim()) return rows;
    const keyword = query.toLowerCase();

    return rows
      .map((row) => ({
        ...row,
        movies: row.movies.filter((movie) =>
          [movie.title, movie.genre, movie.match].some((value) =>
            value.toLowerCase().includes(keyword)
          )
        )
      }))
      .filter((row) => row.movies.length > 0);
  }, [query]);

  return (
    <main className="min-h-screen bg-ink">
      <Header query={query} onQueryChange={setQuery} />
      <Hero onMoreInfo={() => setSelectedMovie({ ...hero, genre: "Crime Thriller", match: "98% Match" })} />

      <div className="-mt-20 pb-12">
        {filteredRows.length > 0 ? (
          filteredRows.map((row) => (
            <MovieRow key={row.title} title={row.title} movies={row.movies} onSelect={setSelectedMovie} />
          ))
        ) : (
          <p className="px-5 py-16 text-zinc-300 md:px-12 lg:px-16">
            Tidak ada film yang cocok dengan pencarianmu.
          </p>
        )}
      </div>

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </main>
  );
}

function Header({ query, onQueryChange }) {
  return (
    <header className="fixed inset-x-0 top-0 z-30 flex items-center gap-5 bg-gradient-to-b from-black/90 to-transparent px-5 py-4 md:px-12 lg:px-16">
      <a className="shrink-0 text-2xl font-black uppercase tracking-normal text-netflix md:text-3xl" href="#">
        StreamFlix
      </a>
      <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-200 md:flex">
        <a className="text-white" href="#">Home</a>
        <a className="transition hover:text-white" href="#">Series</a>
        <a className="transition hover:text-white" href="#">Movies</a>
        <a className="transition hover:text-white" href="#">New & Popular</a>
        <a className="transition hover:text-white" href="#">My List</a>
      </nav>
      <div className="ml-auto flex items-center gap-3">
        <input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          className="w-32 rounded border border-white/15 bg-black/45 px-3 py-2 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-white/60 md:w-56"
          placeholder="Search"
          type="search"
          aria-label="Cari film"
        />
        <button
          className="h-8 w-8 rounded bg-gradient-to-br from-yellow-300 via-red-600 to-blue-700"
          type="button"
          aria-label="Profil"
        />
      </div>
    </header>
  );
}

function Hero({ onMoreInfo }) {
  const heroStyle = hero.image
    ? { backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.88), rgba(0,0,0,.55) 42%, rgba(0,0,0,.08)), linear-gradient(0deg, #141414, transparent 35%), url(${hero.image})` }
    : { backgroundImage: "linear-gradient(90deg, rgba(0,0,0,.88), rgba(0,0,0,.55) 42%, rgba(0,0,0,.08)), linear-gradient(0deg, #141414, transparent 35%), linear-gradient(135deg, #271111, #191919 45%, #2d1c3f)" };

  return (
    <section
      className="relative flex min-h-[76vh] items-center bg-cover bg-center px-5 pb-28 pt-28 md:px-12 lg:px-16"
      style={heroStyle}
    >
      <div className="max-w-2xl">
        <div className="mb-4 flex items-center gap-2 text-xs font-extrabold uppercase text-white">
          <span className="text-xl text-netflix">N</span>
          Series Original
        </div>
        <h1 className="max-w-[10ch] text-5xl font-black uppercase leading-none tracking-normal md:text-7xl lg:text-8xl">
          {hero.title}
        </h1>
        <div className="my-5 flex flex-wrap gap-3 text-sm font-bold text-zinc-200 md:text-base">
          <span className="text-emerald-300">98% Match</span>
          <span>{hero.year}</span>
          <span className="border border-white/50 px-1">{hero.age}</span>
          <span>{hero.seasons}</span>
          <span>Dolby Vision</span>
        </div>
        <p className="max-w-xl text-base leading-7 text-zinc-100 md:text-lg">
          {hero.description}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button className="rounded bg-white px-6 py-3 font-extrabold text-black transition hover:bg-zinc-200" type="button">
            ▶ Play
          </button>
          <button onClick={onMoreInfo} className="rounded bg-zinc-500/75 px-6 py-3 font-extrabold text-white transition hover:bg-zinc-500" type="button">
            ⓘ More Info
          </button>
        </div>
      </div>
    </section>
  );
}

function MovieModal({ movie, onClose }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-2xl overflow-hidden rounded bg-zinc-950 shadow-cinematic">
        <div className="relative aspect-video bg-zinc-900" style={{ background: movie.fallback || "linear-gradient(135deg, #271111, #191919)" }}>
          <button
            onClick={onClose}
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-black/70 text-xl text-white"
            type="button"
            aria-label="Tutup"
          >
            ×
          </button>
          <div className="absolute bottom-5 left-5 right-5">
            <h2 className="text-3xl font-black">{movie.title}</h2>
          </div>
        </div>
        <div className="p-5 md:p-7">
          <div className="mb-3 flex gap-3 text-sm font-bold">
            <span className="text-emerald-300">{movie.match}</span>
            <span>{movie.genre}</span>
            <span>HD</span>
          </div>
          <p className="text-zinc-300">
            Detail film ini bisa nanti kamu sambungkan ke TMDB API, halaman detail, favorite list, atau trailer preview.
          </p>
          <div className="mt-5 flex gap-3">
            <button className="rounded bg-white px-5 py-2 font-extrabold text-black" type="button">▶ Play</button>
            <button className="rounded border border-white/30 px-5 py-2 font-extrabold text-white" type="button">+ My List</button>
          </div>
        </div>
      </div>
    </div>
  );
}
