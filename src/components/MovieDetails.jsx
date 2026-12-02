
import { X, Star, Calendar, Clock } from "lucide-react";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function MovieDetails({ movie, onClose }) {
  if (!movie) return null;

  const poster = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : "/fallback-movie.svg";

  const releaseYear = movie.release_date
    ? movie.release_date.substring(0, 4)
    : "Unknown";

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="details-modal"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="movie-title"
      >
        <button
          className="close-btn"
          onClick={onClose}
          aria-label="Close movie details"
        >
          <X size={22} />
        </button>

        <div className="details-content">
          <img
            src={poster}
            alt={`${movie.title} poster`}
            className="details-poster"
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = "/fallback-movie.svg";
            }}
          />

          <div className="details-text">
            <p className="details-label">MOVIE DETAILS</p>

            <h2 id="movie-title">{movie.title}</h2>

            <div className="details-meta">
              <span>
                <Calendar size={15} />
                {releaseYear}
              </span>

              {movie.runtime > 0 && (
                <span>
                  <Clock size={15} />
                  {movie.runtime} min
                </span>
              )}

              <span className="details-rating">
                <Star size={15} fill="currentColor" />
                {Number(movie.vote_average || 0).toFixed(1)}/10
              </span>
            </div>

            <div className="genre-list">
              {movie.genres?.map((genre) => (
                <span key={genre.id}>{genre.name}</span>
              ))}
            </div>

            <h3>Overview</h3>

            <p className="overview">
              {movie.overview || "No movie description available."}
            </p>

            {movie.tagline && (
              <p className="tagline">"{movie.tagline}"</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
