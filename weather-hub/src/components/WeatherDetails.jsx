import { formatTemp, formatWind } from "../utils/helpers";
import "./WeatherDetails.css";

function WeatherDetails({ data, unit }) {
  const details = [
    { icon: "💧", label: "Humidity", value: `${data.main.humidity}%` },
    { icon: "🌬️", label: "Wind Speed", value: formatWind(data.wind.speed, unit) },
    { icon: "🌡️", label: "Feels Like", value: `${formatTemp(data.main.feels_like, unit)}°${unit}` },
    { icon: "🧭", label: "Pressure", value: `${data.main.pressure} hPa` },
  ];

  return (
    <section className="details">
      {details.map((item) => (
        <div className="details__item glass" key={item.label}>
          <span className="details__icon">{item.icon}</span>
          <p className="details__value">{item.value}</p>
          <p className="details__label">{item.label}</p>
        </div>
      ))}
    </section>
  );
}

export default WeatherDetails;
