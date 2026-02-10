import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieTrailers } from "../api/tmdb";

export default function Trailers() {
  const { id } = useParams();
  const [trailers, setTrailers] = useState([]);

  useEffect(() => {
    getMovieTrailers(id).then(data =>
      setTrailers(
        data.results.filter(
          v => v.site === "YouTube" && v.type === "Trailer"
        )
      )
    );
  }, [id]);

  return (
    <div className="trailers-container">
      <Link to={`/movie/${id}`} className="btn-red">
        ← Volver a detalles
      </Link>


      <h1 className="trailers-title">Trailers</h1>

      <div className="trailers-grid">
        {trailers.map(trailer => (
          <div key={trailer.id} className="trailer-card">
            <iframe
              src={`https://www.youtube.com/embed/${trailer.key}`}
              title={trailer.name}
              allowFullScreen
            />
            <p>{trailer.name}</p>
          </div>
        ))}
      </div>

      {trailers.length === 0 && (
        <p className="no-trailers">No hay trailers disponibles</p>
      )}
    </div>
  );
}

