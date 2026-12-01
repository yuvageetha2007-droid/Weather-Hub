import "./Navbar.css";

function Navbar({ unit, onToggleUnit }) {
  return (
    <nav className="navbar glass">
      <h1 className="navbar__logo">
        Weather Hub <span>🌦️</span>
      </h1>

      <div className="unit-toggle" role="group" aria-label="Temperature unit">
        <button
          className={unit === "C" ? "active" : ""}
          onClick={() => unit !== "C" && onToggleUnit()}
        >
          °C
        </button>
        <button
          className={unit === "F" ? "active" : ""}
          onClick={() => unit !== "F" && onToggleUnit()}
        >
          °F
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
