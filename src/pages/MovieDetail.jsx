import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieDetails } from "../api/tmdb";

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieDetails(id).then(setMovie);
  }, [id]);

  if (!movie) return <p className="loading">Cargando...</p>;

  return (
    <div className="detail-container">
      <Link to="/" className="btn-red">← Volver al inicio</Link>

      <div className="detail-content">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />

        <div className="detail-info">
          <h1>{movie.title}</h1>

          <p className="tagline">{movie.tagline}</p>

          <p className="overview">{movie.overview}</p>

          <div className="detail-meta">
            <span>📅 {movie.release_date}</span>
            <span>⭐ {movie.vote_average}</span>
            <span>⏱ {movie.runtime} min</span>
          </div>

          <Link to={`/movie/${id}/trailers`} className="btn-red">
                Ver trailers
            </Link>
        </div>
      </div>
    </div>
  );
}
