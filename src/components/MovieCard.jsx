import React from "react";
import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/movieDetails/${movie.id}`)}
      style={{
        border: "1px solid gray",
        borderRadius: "10px",
        padding: "10px",
        cursor: "pointer",
        textAlign: "center",
      }}
    >
      <img src={movie.image?.medium} alt={movie.name} style={{ width: "100%", borderRadius: "10px" }} />
      <h3>{movie.name}</h3>
      <p>Language: {movie.language}</p>
      <p>Rating: {movie.rating?.average || "N/A"}</p>
    </div>
  );
};

export default MovieCard;
