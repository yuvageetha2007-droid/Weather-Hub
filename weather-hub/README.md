# Weather Hub 🌦️

A simple, modern weather website built with **React + Vite** and the **OpenWeatherMap API**.

## Features
- Search weather by city name
- Current location weather (📍 My Location)
- Celsius / Fahrenheit toggle
- Humidity, wind speed, feels-like, pressure
- Hourly forecast (next 24 hours) and 5-day forecast
- Loading animation and error message for invalid cities
- Glassmorphism design, responsive for mobile and desktop

## How to run
1. Install Node.js (v18 or newer): https://nodejs.org
2. Get a free API key: https://openweathermap.org/api
3. In this folder, copy `.env.example` to `.env` and paste your key:
   ```
   VITE_OPENWEATHER_API_KEY=your_real_key
   ```
4. Open a terminal in this folder and run:
   ```
   npm install
   npm run dev
   ```
5. Open the link shown in the terminal (usually http://localhost:5173)

> New API keys can take up to 2 hours to activate. Until then you will see "Invalid API key".

## Folder structure
```
weather-hub/
├── index.html
├── package.json
├── vite.config.js
├── .env.example
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── components/
    │   ├── Navbar.jsx / Navbar.css
    │   ├── SearchBar.jsx / SearchBar.css
    │   ├── WeatherCard.jsx / WeatherCard.css
    │   ├── WeatherDetails.jsx / WeatherDetails.css
    │   ├── HourlyForecast.jsx / HourlyForecast.css
    │   ├── Forecast.jsx / Forecast.css
    │   └── Loader.jsx / Loader.css
    ├── utils/
    │   ├── weatherApi.js   (API calls)
    │   └── helpers.js      (unit conversion, dates, forecast grouping)
    └── styles/
        └── index.css       (global styles + glass effect)
```

## Change the background images
Open `src/App.css` and replace the `url(...)` in `.theme-clear`, `.theme-rain`, etc. with any image you like.
