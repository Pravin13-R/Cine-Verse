
import { Search } from "lucide-react";

function SearchBar({ query, setQuery, onSearch }) {
  function handleSubmit(event) {
    event.preventDefault();
    onSearch();
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <Search size={20} />

      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search movies..."
        aria-label="Search movies"
      />

      <button type="submit">
        Search
      </button>
    </form>
  );
}

export default SearchBar;
