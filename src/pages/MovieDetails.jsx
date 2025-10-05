import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      const res = await axios.get(`https://api.tvmaze.com/shows/${id}`);
      setMovie(res.data);
    };
    fetchMovie();
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{movie.name}</h1>
      <img src={movie.image?.medium} alt={movie.name} />
      <p><b>Language:</b> {movie.language}</p>
      <p><b>Genres:</b> {movie.genres.join(", ")}</p>
      <p><b>Rating:</b> {movie.rating?.average || "N/A"}</p>
      <p dangerouslySetInnerHTML={{ __html: movie.summary }}></p>
    </div>
  );
};

export default MovieDetails;
