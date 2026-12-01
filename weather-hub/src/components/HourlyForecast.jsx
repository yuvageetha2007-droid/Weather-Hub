import { formatHour, formatTemp, getIconUrl } from "../utils/helpers";
import "./HourlyForecast.css";

function HourlyForecast({ hours, unit, timezone }) {
  return (
    <section className="hourly glass">
      <h3 className="section-title">Hourly Forecast</h3>

      <div className="hourly__list">
        {hours.map((hour) => (
          <div className="hourly__item" key={hour.dt}>
            <p className="hourly__time">{formatHour(hour.dt, timezone)}</p>
            <img src={getIconUrl(hour.weather[0].icon)} alt={hour.weather[0].description} />
            <p className="hourly__temp">
              {formatTemp(hour.main.temp, unit)}°
            </p>
            <p className="hourly__rain">💧 {Math.round(hour.pop * 100)}%</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HourlyForecast;
