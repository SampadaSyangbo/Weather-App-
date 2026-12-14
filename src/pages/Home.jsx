import { useEffect, useState } from "react";
import WeatherCard from "../components/WeatherCard";
import useLocalStorage from "../hooks/useLocalStorage";
import { CITIES, DEFAULT_CITY_ID, fetchWeather } from "../services/weatherService";

export default function Home() {
  const [cityId, setCityId] = useState(DEFAULT_CITY_ID);
  const [savedUnit, setSavedUnit] = useLocalStorage("weather-unit", "C");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  // Only "C" and "F" are allowed, even if Local Storage contains something else.
  const unit = savedUnit === "F" ? "F" : "C";
  const city = CITIES.find((item) => item.id === cityId) ?? CITIES[0];

  // Runs on first load and again whenever the city changes (or "Try again" is pressed).
  // The unit is NOT a dependency, so changing °C/°F does not call the API again.
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");

    fetchWeather(city.query, controller.signal)
      .then((data) => setWeather(data))
      .catch((err) => {
        if (err.name === "AbortError") return;
        setWeather(null);
        setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    // If the city changes quickly, the old request is cancelled.
    return () => controller.abort();
  }, [city.query, retryCount]);

  return (
    <div className="page">
      <h1>Weather Dashboard</h1>
      <p className="lead">Choose a city to see its current weather.</p>

      <div className="card controls">
        <div className="field">
          <label htmlFor="city-select">City</label>
          <select id="city-select" value={cityId} onChange={(e) => setCityId(e.target.value)}>
            {CITIES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <span id="unit-label" className="label">
            Temperature unit
          </span>
          <div className="unit-toggle" role="group" aria-labelledby="unit-label">
            <button
              type="button"
              className={unit === "C" ? "unit-btn selected" : "unit-btn"}
              aria-pressed={unit === "C"}
              onClick={() => setSavedUnit("C")}
            >
              °C
            </button>
            <button
              type="button"
              className={unit === "F" ? "unit-btn selected" : "unit-btn"}
              aria-pressed={unit === "F"}
              onClick={() => setSavedUnit("F")}
            >
              °F
            </button>
          </div>
        </div>
      </div>

      {loading && (
        <div className="card status" role="status">
          <span className="spinner" aria-hidden="true"></span>
          Loading weather for {city.label}...
        </div>
      )}

      {!loading && error && (
        <div className="card status error" role="alert">
          <p>{error}</p>
          <button type="button" className="btn" onClick={() => setRetryCount((n) => n + 1)}>
            Try again
          </button>
        </div>
      )}

      {!loading && !error && weather && <WeatherCard weather={weather} unit={unit} />}
    </div>
  );
}
