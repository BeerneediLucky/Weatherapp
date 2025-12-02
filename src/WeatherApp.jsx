import React, { useState } from "react";
import "./WeatherApp.css"; // import the CSS

function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [meta, setMeta] = useState("");
  const [error, setError] = useState("");

  const handleSearch = async () => {
    const cityname = city.trim();
    if (!cityname) {
      setError("Please enter a city name.");
      setWeather(null);
      setMeta("");
      return;
    }

    setError("");
    setMeta("Fetching weather...");
    setWeather(null);

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=f290ddb6c75b7a3d31e9e8ece2f5b953&units=metric`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod !== 200) {
        setError("City not found. Try another name.");
        setWeather(null);
        setMeta("");
        return;
      }

      setWeather({
        name: data.name,
        temp: data.main.temp.toFixed(1),
        feelsLike: data.main.feels_like.toFixed(1),
        humidity: data.main.humidity,
        description: data.weather[0].description.toUpperCase(),
      });

      setMeta(
        `Feels like ${data.main.feels_like.toFixed(1)}°C • Humidity ${data.main.humidity}%`
      );
    } catch (err) {
      setError("Unable to fetch weather. Check your connection.");
      setWeather(null);
      setMeta("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="weather-body">
      <div className="weather-wrapper">
        <div className="weather-card">
          <div className="weather-header">
            <h5>
              <i className="bi bi-cloud-sun-fill"></i> Weather App
            </h5>
            <p>Instant weather for any city you type.</p>
            <div className="tag-pill">
              <i className="bi bi-lightning-charge-fill"></i>
              <span>Live updates</span>
            </div>
          </div>

          <div className="input-group custom-input-group">
            <input
              type="text"
              placeholder="Search by city name"
              className="form-control"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                if (error) setError("");
              }}
              onKeyDown={handleKeyDown}
            />
            <button onClick={handleSearch} className="btn btn-search">
              <i className="bi bi-search"></i>
            </button>
          </div>

          <div className="weather-info">
            {error && <div className="weather-error fade-in">{error}</div>}

            {weather && (
              <>
                <div className="weather-city fade-in">{weather.name}</div>

                <div className="weather-temp fade-in">
                  <span className="icon bi bi-thermometer-half"></span>
                  {weather.temp} &deg;C
                </div>

                <div className="weather-desc fade-in">
                  {weather.description}
                </div>
              </>
            )}

            {!error && !weather && meta && (
              <div className="weather-meta fade-in">{meta}</div>
            )}

            {meta && weather && (
              <div className="weather-extra fade-in">{meta}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherApp;
