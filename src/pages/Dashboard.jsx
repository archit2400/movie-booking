import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";


export default function Dashboard() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const fetchMovies = async (name) => {
    if (!name) return;

    const res = await fetch(
      `https://www.omdbapi.com/?s=${name}&apikey=2f807fd0`
    );
    const data = await res.json();

    if (data.Search) {
      const detailedMovies = await Promise.all(
        data.Search.map(async (m) => {
          const r = await fetch(
            `https://www.omdbapi.com/?i=${m.imdbID}&apikey=2f807fd0`
          );
          const detail = await r.json();
          return { ...m, rating: detail.imdbRating, genre: detail.Genre };
        })
      );

      setMovies(detailedMovies);
    } else {
      setMovies([]);
    }
  };

  useEffect(() => {
    fetchMovies("avengers");
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") fetchMovies(search);
  };

  return (
    <>
      <Navbar />

      <div className="flex justify-center bg-black">
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-1/2 p-3 rounded-l-lg text-black bg-white outline-none"
        />
        <button
          onClick={() => fetchMovies(search)}
          className="bg-red-600 px-6 rounded-r-lg font-semibold"
        >
          Search
        </button>
      </div>

 <div
  className="h-[75vh] flex items-center"
  style={{
    backgroundImage: "url('/dune2.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="bg-black/60 w-full h-full flex items-center px-10">
    <div className="max-w-2xl">
      <span className="bg-red-600 px-3 py-1 rounded text-sm font-semibold">
        FEATURED NOW
      </span>

      <h1 className="text-6xl font-bold mt-4 leading-tight">
        Dune: Part Two
      </h1>

      <p className="text-gray-300 mt-4 text-lg">
        Experience the mythic journey of Paul Atreides as he unites with
        Chani and the Fremen on a warpath of revenge.
      </p>

      <div className="flex gap-4 mt-8">
        <a
          href="https://www.youtube.com/watch?v=Way9Dexny3w"
          target="_blank"
          rel="noreferrer"
          className="bg-red-600 px-6 py-3 rounded font-semibold hover:bg-red-700 transition"
        >
          ▶ Watch Trailer
        </a>

        <button
          onClick={async () => {
            const res = await fetch(
              `https://www.omdbapi.com/?t=Dune&apikey=2f807fd0`
            );
            const movie = await res.json();
            navigate("/halls", { state: movie });
          }}
          className="bg-gray-700 px-6 py-3 rounded font-semibold hover:bg-gray-600 transition"
        >
          🎟 Book Tickets
        </button>
      </div>
    </div>
  </div>
</div>



      <h1 className="text-4xl ml-5 mt-6">Explore More</h1>

      <div className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <div
              key={movie.imdbID}
              className="bg-gray-800 rounded-lg p-3 shadow-lg hover:scale-105 transition"
            >
              <img
                src={movie.Poster}
                alt={movie.Title}
                className="rounded h-64 w-full object-cover mb-2"
              />

              <h3 className="font-bold">{movie.Title}</h3>
              <p className="text-gray-400">{movie.Year}</p>

              <p className="text-yellow-400 text-sm">
                ⭐ {movie.rating} | {movie.genre}
              </p>

              <button
                onClick={() => navigate("/halls", { state: movie })}
                className="mt-3 w-full bg-green-600 py-2 rounded font-semibold"
              >
                Book Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
