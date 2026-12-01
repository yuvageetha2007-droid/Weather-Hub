import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import WeatherDetails from "./components/WeatherDetails";
import Forecast from "./components/Forecast";
import HourlyForecast from "./components/HourlyForecast";
import Loader from "./components/Loader";
import { fetchWeather } from "./utils/weatherApi";
import { getTheme, getDailyForecast, getHourlyForecast } from "./utils/helpers";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null); // { current, forecast }
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("C"); // "C" or "F"

  // Fetch weather for a city name OR for coordinates
  const loadWeather = async (params) => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchWeather(params);
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (city) => loadWeather({ q: city });

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setError("Your browser does not support location.");
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => loadWeather({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      () => {
        setLoading(false);
        setError("Location access denied. Allow location permission or search by city.");
      }
    );
  };

  const toggleUnit = () => setUnit((u) => (u === "C" ? "F" : "C"));

  // Load a default city when the app opens
  useEffect(() => {
    loadWeather({ q: "London" });
  }, []);

  const theme = weather ? getTheme(weather.current.weather[0].main) : "clear";
  const timezone = weather ? weather.current.timezone : 0;

  return (
    <div className={`app theme-${theme}`}>
      <div className="app__container">
        <Navbar unit={unit} onToggleUnit={toggleUnit} />
        <SearchBar
          onSearch={handleSearch}
          onUseLocation={handleUseLocation}
          disabled={loading}
        />

        {error && (
          <div className="error glass" role="alert">
            ⚠️ {error}
          </div>
        )}

        {loading && <Loader />}

        {!loading && weather && (
          <main className="dashboard">
            <div className="dashboard__top">
              <WeatherCard data={weather.current} unit={unit} />
              <WeatherDetails data={weather.current} unit={unit} />
            </div>

            <HourlyForecast
              hours={getHourlyForecast(weather.forecast.list)}
              unit={unit}
              timezone={timezone}
            />
            <Forecast
              days={getDailyForecast(weather.forecast.list, timezone)}
              unit={unit}
              timezone={timezone}
            />
          </main>
        )}

        <footer className="footer">Weather data by OpenWeatherMap</footer>
      </div>
    </div>
  );
}

export default App;
