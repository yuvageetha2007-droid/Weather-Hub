import { formatDay, formatTemp, getIconUrl } from "../utils/helpers";
import "./Forecast.css";

function Forecast({ days, unit, timezone }) {
  return (
    <section className="forecast glass">
      <h3 className="section-title">5-Day Forecast</h3>

      <div className="forecast__list">
        {days.map((day) => (
          <div className="forecast__item" key={day.dt}>
            <p className="forecast__day">{formatDay(day.dt, timezone)}</p>
            <img src={getIconUrl(day.icon)} alt={day.description} />
            <p className="forecast__desc">{day.description}</p>
            <p className="forecast__temp">
              <strong>{formatTemp(day.max, unit)}°</strong>
              <span>{formatTemp(day.min, unit)}°</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Forecast;
