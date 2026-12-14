import { convertTemperature } from "../services/weatherService";
import { DropIcon, ThermometerIcon, WindIcon, CloudIcon } from "./Icons";

function capitalise(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export default function WeatherCard({ weather, unit }) {
  const temperature = convertTemperature(weather.temperatureC, unit);
  const feelsLike =
    weather.feelsLikeC === null ? null : convertTemperature(weather.feelsLikeC, unit);

  return (
    <section className="card weather-card" aria-label={`Current weather in ${weather.city}`}>
      <div className="weather-top">
        <div>
          <h2 className="city-name">
            {weather.city}
            {weather.country && <span className="country">, {weather.country}</span>}
          </h2>
          <p className="description">{capitalise(weather.description)}</p>
        </div>
        <img
          className="weather-img"
          src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
          alt={weather.condition}
          width="96"
          height="96"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      </div>

      <p className="temperature" data-testid="temperature">
        {temperature}°{unit}
      </p>

      <dl className="details">
        <div className="detail">
          <ThermometerIcon />
          <dt>Feels like</dt>
          <dd>{feelsLike === null ? "Not available" : `${feelsLike}°${unit}`}</dd>
        </div>
        <div className="detail">
          <DropIcon />
          <dt>Humidity</dt>
          <dd>{weather.humidity}%</dd>
        </div>
        <div className="detail">
          <CloudIcon />
          <dt>Conditions</dt>
          <dd>{weather.condition}</dd>
        </div>
        <div className="detail">
          <WindIcon />
          <dt>Wind</dt>
          <dd>{weather.windSpeed === null ? "Not available" : `${weather.windSpeed} m/s`}</dd>
        </div>
      </dl>
    </section>
  );
}
