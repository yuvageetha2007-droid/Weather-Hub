import { useState } from "react";
import "./SearchBar.css";

function SearchBar({ onSearch, onUseLocation, disabled }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    onSearch(city.trim());
  };

  return (
    <form className="search glass" onSubmit={handleSubmit}>
      <span className="search__icon">🔍</span>
      <input
        type="text"
        placeholder="Search city (e.g. Paris)"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        aria-label="City name"
      />
      <button type="submit" className="search__btn" disabled={disabled}>
        Search
      </button>
      <button
        type="button"
        className="search__location"
        onClick={onUseLocation}
        disabled={disabled}
        title="Use my current location"
      >
        📍 <span>My Location</span>
      </button>
    </form>
  );
}

export default SearchBar;
