// Small helper functions used by the components.

// ---------- Units ----------
export const celsiusToFahrenheit = (c) => (c * 9) / 5 + 32;

export const formatTemp = (celsius, unit) =>
  Math.round(unit === "C" ? celsius : celsiusToFahrenheit(celsius));

export const formatWind = (metersPerSecond, unit) =>
  unit === "C"
    ? `${(metersPerSecond * 3.6).toFixed(1)} km/h`
    : `${(metersPerSecond * 2.237).toFixed(1)} mph`;

// ---------- Icons ----------
export const getIconUrl = (icon) => `https://openweathermap.org/img/wn/${icon}@4x.png`;

// ---------- Theme (decides the background) ----------
export function getTheme(main) {
  switch (main) {
    case "Clear":
      return "clear";
    case "Clouds":
      return "clouds";
    case "Rain":
    case "Drizzle":
      return "rain";
    case "Thunderstorm":
      return "storm";
    case "Snow":
      return "snow";
    default:
      return "mist"; // Mist, Fog, Haze, Smoke...
  }
}

// ---------- Time (uses the searched city's own timezone) ----------
// OpenWeatherMap gives the timezone as "seconds from UTC".
const toCityDate = (unixSeconds, timezoneOffset) =>
  new Date((unixSeconds + timezoneOffset) * 1000);

export function formatHour(unixSeconds, timezoneOffset) {
  const date = toCityDate(unixSeconds, timezoneOffset);
  const hours = date.getUTCHours();
  const suffix = hours >= 12 ? "PM" : "AM";
  return `${hours % 12 || 12} ${suffix}`;
}

export function formatDay(unixSeconds, timezoneOffset) {
  return toCityDate(unixSeconds, timezoneOffset).toLocaleDateString("en-US", {
    weekday: "short",
    timeZone: "UTC",
  });
}

export function formatFullDate(unixSeconds, timezoneOffset) {
  return toCityDate(unixSeconds, timezoneOffset).toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });
}

// ---------- Forecast data ----------
// The API returns a forecast every 3 hours. We group them by day for the 5-day view.
export function getDailyForecast(list, timezoneOffset) {
  const days = {};

  list.forEach((item) => {
    const date = toCityDate(item.dt, timezoneOffset);
    const key = date.toISOString().slice(0, 10); // e.g. "2026-12-01"
    if (!days[key]) days[key] = [];
    days[key].push({ ...item, hour: date.getUTCHours() });
  });

  return Object.values(days)
    .slice(0, 5)
    .map((items) => {
      // Use the reading closest to 12 noon for the day's icon
      const midday = items.reduce((best, item) =>
        Math.abs(item.hour - 12) < Math.abs(best.hour - 12) ? item : best
      );
      return {
        dt: midday.dt,
        min: Math.min(...items.map((i) => i.main.temp_min)),
        max: Math.max(...items.map((i) => i.main.temp_max)),
        icon: midday.weather[0].icon,
        description: midday.weather[0].description,
      };
    });
}

export const getHourlyForecast = (list) => list.slice(0, 8); // next 24 hours
