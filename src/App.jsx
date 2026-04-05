import { useState } from "react";
import "./App.css";

const movies = [
  {
    title: "Inception",
    category: ["mystery", "sci-fi", "thriller"],
    year: 2010,
    poster: "https://image.tmdb.org/t/p/w500/qmDpIHrmpJINaRKAfWQfftjCdyi.jpg",
  },
  {
    title: "Interstellar",
    category: ["sci-fi", "drama"],
    year: 2014,
    poster: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
  },
  {
    title: "The Dark Knight",
    category: ["action", "thriller", "drama"],
    year: 2008,
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  },
  {
    title: "3 Idiots",
    category: ["happy", "comedy", "drama"],
    year: 2009,
    poster: "https://image.tmdb.org/t/p/w500/66A9MqXOyVFCssoloscw79z8Tew.jpg",
  },
  {
    title: "Coco",
    category: ["animation", "sad", "family"],
    year: 2017,
    poster: "https://image.tmdb.org/t/p/w500/eKi8dIrr8voobbaGzDpe8w0PVbC.jpg",
  },
  {
    title: "Titanic",
    category: ["romance", "drama", "sad"],
    year: 1997,
    poster: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
  },
  {
    title: "The Hangover",
    category: ["comedy", "happy"],
    year: 2009,
    poster: "https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63X9VHCLWDAYP.jpg",
  },
  {
    title: "Avengers: Endgame",
    category: ["action", "sci-fi"],
    year: 2019,
    poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
  },
];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      category === "all" || movie.category.includes(category);

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      <header>
        <h1>🎬 Movie Finder</h1>

        <input
          type="text"
          placeholder="Search movie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All Categories</option>
          <option value="happy">Happy</option>
          <option value="sad">Sad</option>
          <option value="mystery">Mystery</option>
          <option value="animation">Animation</option>
          <option value="action">Action</option>
          <option value="comedy">Comedy</option>
          <option value="thriller">Thriller</option>
          <option value="romance">Romance</option>
          <option value="sci-fi">Sci-Fi</option>
          <option value="drama">Drama</option>
        </select>
      </header>

      <div className="movies">
        {filteredMovies.map((movie, index) => (
          <div className="card" key={index}>
            <img src={movie.poster} alt={movie.title} />
            <div className="title">{movie.title}</div>
            <div className="category">
              {movie.category.join(", ")} • {movie.year}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;