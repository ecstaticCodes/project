/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState("movie");
  const [selected, setSelected] = useState(null);

  const API_KEY = "2dca580c2a14b55200e784d157207b4d";

  // Function to fetch movies
  const fetchMovies = async () => {
    setLoading(true);
    try {
      let url = `https://api.themoviedb.org/3/trending/${type}/week?api_key=${API_KEY}`;
      if (search) {
        url = `https://api.themoviedb.org/3/search/${type}?api_key=${API_KEY}&query=${search}`;
      }
      const res = await fetch(url);
      const data = await res.json();
      setMovies(data.results || []);
    } catch (e) {
      console.log("Error!", e);
    }
    setLoading(false);
  };

  // Run when type or search changes
  useEffect(() => {
    fetchMovies();
  }, [type, search]);

  return (
    <div className="bg-gray-900 min-h-screen text-white p-5">
      <div className="max-w-4xl mx-auto">
        
        <h1 className="text-4xl font-bold mb-5">🎬 My Movie App</h1>

        {/* Search and Buttons */}
        <div className="flex gap-3 mb-10">
          <input 
            type="text" 
            placeholder="Search here..." 
            className="p-2 rounded bg-gray-800 border border-gray-700 w-full"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button 
            onClick={() => setType("movie")}
            className={`p-2 rounded ${type === "movie" ? "bg-blue-600" : "bg-gray-700"}`}
          >
            Movies
          </button>
          <button 
            onClick={() => setType("tv")}
            className={`p-2 rounded ${type === "tv" ? "bg-blue-600" : "bg-gray-700"}`}
          >
            TV
          </button>
        </div>

        {/* Loading text */}
        {loading && <p>Loading movies...</p>}

        {/* Movie List */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {movies.map((m) => (
            <div 
              key={m.id} 
              className="bg-gray-800 p-2 rounded cursor-pointer hover:opacity-80"
              onClick={() => setSelected(m)}
            >
              <img 
                src={"https://image.tmdb.org/t/p/w500" + m.poster_path} 
                alt="poster" 
                className="rounded mb-2"
                referrerPolicy="no-referrer"
              />
              <p className="font-bold text-sm truncate">{m.title || m.name}</p>
              <p className="text-yellow-400 text-xs">⭐ {m.vote_average}</p>
            </div>
          ))}
        </div>

        {/* Simple Modal */}
        {selected && (
          <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center p-5">
            <div className="bg-gray-800 p-5 rounded-lg max-w-lg w-full relative">
              <button 
                className="absolute top-2 right-2 text-2xl"
                onClick={() => setSelected(null)}
              >
                ❌
              </button>
              <h2 className="text-2xl font-bold mb-3">{selected.title || selected.name}</h2>
              <img 
                src={"https://image.tmdb.org/t/p/w500" + selected.backdrop_path} 
                className="w-full rounded mb-3"
                referrerPolicy="no-referrer"
              />
              <p className="text-gray-300">{selected.overview}</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

