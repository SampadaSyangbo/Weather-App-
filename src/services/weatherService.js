// All code that talks to the OpenWeatherMap API lives in this file.

const API_URL = "https://api.openweathermap.org/data/2.5/weather";

// Cities shown in the dropdown. "query" is the text sent to the API (city,country code).
export const CITIES = [
  { id: "kathmandu", label: "Kathmandu, Nepal", query: "Kathmandu,NP" },
  { id: "london", label: "London, United Kingdom", query: "London,GB" },
  { id: "new-york", label: "New York, United States", query: "New York,US" },
  { id: "tokyo", label: "Tokyo, Japan", query: "Tokyo,JP" },
  { id: "sydney", label: "Sydney, Australia", query: "Sydney,AU" },
  { id: "cairo", label: "Cairo, Egypt", query: "Cairo,EG" },
];

export const DEFAULT_CITY_ID = "kathmandu";

// Temperatures are always requested in Celsius (units=metric).
// The unit toggle only converts the number on screen, so no new request is needed.
export function convertTemperature(celsius, unit) {
  const value = unit === "F" ? (celsius * 9) / 5 + 32 : celsius;
  return Math.round(value);
}

export async function fetchWeather(query, signal) {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

  if (!apiKey || apiKey === "your_api_key_here") {
    throw new Error(
      "The API key is missing. Add VITE_OPENWEATHER_API_KEY to your .env file and restart the dev server."
    );
  }

  const url = `${API_URL}?q=${encodeURIComponent(query)}&units=metric&appid=${apiKey}`;

  let response;
  try {
    response = await fetch(url, { signal });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error("Network error. Please check your internet connection and try again.");
  }

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error(
        "The API key was not accepted. Check the key in your .env file. New keys can take a while to activate."
      );
    }
    if (response.status === 404) throw new Error("The city could not be found.");
    if (response.status === 429) throw new Error("Too many requests. Please wait a moment and try again.");
    throw new Error(`The weather service returned an error (status ${response.status}).`);
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("The weather service sent a response that could not be read.");
  }

  const condition = Array.isArray(data?.weather) ? data.weather[0] : null;
  if (
    typeof data?.main?.temp !== "number" ||
    typeof data?.main?.humidity !== "number" ||
    !condition
  ) {
    throw new Error("The weather service sent incomplete data. Please try again.");
  }

  return {
    city: data.name || query.split(",")[0],
    country: data.sys?.country || "",
    temperatureC: data.main.temp,
    feelsLikeC: typeof data.main.feels_like === "number" ? data.main.feels_like : null,
    humidity: data.main.humidity,
    condition: condition.main,
    description: condition.description,
    icon: condition.icon,
    windSpeed: typeof data.wind?.speed === "number" ? data.wind.speed : null,
  };
}
