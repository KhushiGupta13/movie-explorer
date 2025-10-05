import React, { useEffect, useState } from "react";
import axios from "axios";
import MovieList from "../components/MovieList";

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await axios.get("https://api.tvmaze.com/shows");
        setMovies(res.data);
        setLoading(false);
      } catch (err) {
        setError(true);
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Loading movies...</p>;
  if (error) return <p>Failed to fetch movies.</p>;

  return (
    <div style={{ padding: "20px" }}>
      <input
        type="text"
        placeholder="Search movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {filteredMovies.length === 0 ? (
        <p>No movies found.</p>
      ) : (
        <MovieList movies={filteredMovies} />
      )}
    </div>
  );
};

export default Movies;
