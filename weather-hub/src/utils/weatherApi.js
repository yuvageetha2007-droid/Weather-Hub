// All OpenWeatherMap API calls live here.
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

// We always ask the API for metric (°C, m/s). Fahrenheit is converted in the UI.
async function request(endpoint, params) {
  if (!API_KEY || API_KEY === "your_api_key_here") {
    throw new Error("API key missing. Add it to the .env file and restart the app.");
  }

  const query = new URLSearchParams({ ...params, appid: API_KEY, units: "metric" });
  const response = await fetch(`${BASE_URL}/${endpoint}?${query}`);

  if (response.status === 404) throw new Error("City not found. Check the spelling and try again.");
  if (response.status === 401) throw new Error("Invalid API key. New keys can take up to 2 hours to activate.");
  if (!response.ok) throw new Error("Something went wrong. Please try again.");

  return response.json();
}

// params is either { q: "London" } or { lat: 51.5, lon: -0.12 }
export async function fetchWeather(params) {
  const [current, forecast] = await Promise.all([
    request("weather", params),
    request("forecast", params),
  ]);
  return { current, forecast };
}
