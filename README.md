# Weather Hub 🌦️

A clean, modern and responsive weather website built with **React** and the **OpenWeatherMap API**.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![API](https://img.shields.io/badge/API-OpenWeatherMap-EB6E4B)

## ✨ Features

- 🔍 Search weather by city name
- 📍 Get weather for your current location
- 🌡️ Switch between Celsius (°C) and Fahrenheit (°F)
- 🌤️ Live temperature, condition, humidity, wind speed, feels-like and pressure
- ⏰ Hourly forecast for the next 24 hours
- 📅 5-day weather forecast
- 🖼️ Background changes automatically for sunny, cloudy, rainy, stormy, snowy and misty weather
- ⏳ Loading animation and ⚠️ clear error message for invalid cities
- 📱 Fully responsive, glassmorphism UI with smooth animations

## 🛠️ Tech Stack

React.js, Vite, JavaScript (ES6), HTML5, CSS3, OpenWeatherMap API

## 📁 Project Structure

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
    │   ├── Navbar.jsx
    │   ├── SearchBar.jsx
    │   ├── WeatherCard.jsx
    │   ├── WeatherDetails.jsx
    │   ├── HourlyForecast.jsx
    │   ├── Forecast.jsx
    │   └── Loader.jsx
    ├── utils/
    │   ├── weatherApi.js
    │   └── helpers.js
    └── styles/
        └── index.css
```

## 🚀 Getting Started

1. Install [Node.js](https://nodejs.org) v18 or newer
2. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api)
3. Clone the repo and install dependencies:
   ```bash
   git clone https://github.com/your-username/weather-hub.git
   cd weather-hub
   npm install
   ```
4. Copy `.env.example`, rename it to `.env` and add your key:
   ```
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   ```
5. Start the app:
   ```bash
   npm run dev
   ```
