
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import MovieDetails from "./components/MovieDetails";
import Loader from "./components/Loader";

import { Clapperboard } from "lucide-react";

import "./App.css";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const BASE_URL = "https://api.themoviedb.org/3";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const [loading, setLoading] = useState(true);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const [error, setError] = useState("");
  const [detailsError, setDetailsError] = useState("");

  const [searchLabel, setSearchLabel] = useState("Popular Movies");

  // Fetch popular movies when the application loads.
  useEffect(() => {
    fetchPopularMovies();
  }, []);

  // Reusable API request function.
  async function fetchMovies(endpoint) {
    if (!API_KEY) {
      throw new Error(
        "TMDB API Read Access Token is missing. Add VITE_TMDB_API_KEY to the movie-cinema-app/.env file, then restart the dev server. Get a token at themoviedb.org/settings/api."
      );
    }

    const response = await fetch(
      `${BASE_URL}${endpoint}`,
      {
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${API_KEY}`
        }
      }
    );

    if (!response.ok) {
      throw new Error(
        `Unable to load movies. Server returned ${response.status}.`
      );
    }

    return response.json();
  }

  // Fetch popular movies.
  async function fetchPopularMovies() {
    setLoading(true);
    setError("");
    setSearchLabel("Popular Movies");

    try {
      const data = await fetchMovies(
        "/movie/popular?language=en-US&page=1"
      );

      setMovies(data.results || []);
    } catch (err) {
      setError(err.message);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  // Search movies by title.
  async function searchMovies() {
    const searchTerm = query.trim();

    if (!searchTerm) {
      setError("Please enter a movie name.");
      return;
    }

    setLoading(true);
    setError("");
    setSearchLabel(`Search results for "${searchTerm}"`);

    try {
      const data = await fetchMovies(
        `/search/movie?query=${encodeURIComponent(searchTerm)}&include_adult=false&language=en-US&page=1`
      );

      setMovies(data.results || []);
    } catch (err) {
      setError(err.message);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  // Fetch complete details for the selected movie.
  async function handleMovieSelect(movieId) {
    setSelectedMovie(null);
    setDetailsError("");
    setDetailsLoading(true);

    try {
      const data = await fetchMovies(
        `/movie/${movieId}?language=en-US`
      );

      setSelectedMovie(data);
    } catch (err) {
      setDetailsError(err.message);
    } finally {
      setDetailsLoading(false);
    }
  }

  function handleCloseDetails() {
    setSelectedMovie(null);
    setDetailsError("");
  }

  return (
    <div className="app">
      <Navbar />

      <main className="main-container">
        <section className="hero">
          <p className="hero-label">
            YOUR MOVIE DISCOVERY PLATFORM
          </p>

          <h1>
            Find your next
            <span> favourite movie.</span>
          </h1>

          <p className="hero-description">
            Explore movies, discover new stories and
            find detailed information about your favourites.
          </p>

          <SearchBar
            query={query}
            setQuery={setQuery}
            onSearch={searchMovies}
          />
        </section>

        <section className="movies-section">
          <div className="section-heading">
            <div>
              <h2>{searchLabel}</h2>
              <p>
                {movies.length} movies available
              </p>
            </div>

            <button
              className="popular-btn"
              onClick={() => {
                setQuery("");
                fetchPopularMovies();
              }}
            >
              <Clapperboard size={16} />
              Popular Movies
            </button>
          </div>

          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          {loading ? (
            <Loader />
          ) : movies.length > 0 ? (
            <div className="movie-grid">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onSelect={handleMovieSelect}
                />
              ))}
            </div>
          ) : (
            !error && (
              <div className="empty-state">
                <Clapperboard size={45} />
                <h3>No movies found</h3>
                <p>
                  Try another movie title and search again.
                </p>
              </div>
            )
          )}
        </section>
      </main>

      {detailsLoading && (
        <div className="modal-overlay">
          <Loader />
        </div>
      )}

      {detailsError && (
        <div className="modal-overlay">
          <div className="details-error">
            <p>{detailsError}</p>
            <button onClick={handleCloseDetails}>Close</button>
          </div>
        </div>
      )}

      {selectedMovie && (
        <MovieDetails
          movie={selectedMovie}
          onClose={handleCloseDetails}
        />
      )}

      <footer className="footer">
        <p>
          Movie information provided by TMDB.
          This product uses the TMDB API but is not endorsed or certified by TMDB.
        </p>
      </footer>
    </div>
  );
}

export default App;
