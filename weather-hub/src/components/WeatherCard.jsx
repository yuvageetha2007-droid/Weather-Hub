import { formatTemp, getIconUrl, formatFullDate } from "../utils/helpers";
import "./WeatherCard.css";

function WeatherCard({ data, unit }) {
  const { name, sys, main, weather, dt } = data;
  const timezone = data.timezone;

  return (
    <section className="weather-card glass">
      <div className="weather-card__info">
        <h2 className="weather-card__city">
          📍 {name}, {sys.country}
        </h2>
        <p className="weather-card__date">{formatFullDate(dt, timezone)}</p>

        <div className="weather-card__temp">
          {formatTemp(main.temp, unit)}
          <sup>°{unit}</sup>
        </div>

        <p className="weather-card__condition">{weather[0].description}</p>
      </div>

      <img
        className="weather-card__icon"
        src={getIconUrl(weather[0].icon)}
        alt={weather[0].description}
      />
    </section>
  );
}

export default WeatherCard;
