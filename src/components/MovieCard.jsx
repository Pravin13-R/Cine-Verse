
import { Star } from "lucide-react";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function MovieCard({ movie, onSelect }) {
  const poster = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : "/fallback-movie.svg";

  const year = movie.release_date
    ? movie.release_date.substring(0, 4)
    : "Year unknown";

  const rating = Number(movie.vote_average || 0).toFixed(1);

  return (
    <article
      className="movie-card"
      onClick={() => onSelect(movie.id)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(movie.id);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${movie.title}`}
    >
      <div className="poster-container">
        <img
          src={poster}
          alt={`${movie.title} poster`}
          className="movie-poster"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/fallback-movie.svg";
          }}
        />

        <div className="rating-badge">
          <Star size={14} fill="currentColor" />
          {rating}
        </div>
      </div>

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{year}</p>
      </div>
    </article>
  );
}

export default MovieCard;
