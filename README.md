# Multi-Page Weather Application (React)

## 1. Introduction

This is a multi-page weather application built with React and React Router. It shows the current weather for a city that the user chooses from a list. The data comes from the OpenWeatherMap REST API, so the weather information is real and live.

## 2. Main Features

- Three pages with React Router: Home (`/`), About (`/about`) and Contact (`/contact`).
- A reusable Navbar that stays the same on every page. Changing pages does not reload the browser.
- The weather of a default city (Kathmandu) loads automatically when the app opens.
- A dropdown with six cities from around the world. Choosing a city fetches its latest weather.
- Each city shows its name, temperature, humidity and weather conditions. Feels-like temperature and wind speed are shown too.
- Loading and error messages, including a "Try again" button.
- A Celsius / Fahrenheit toggle. The choice is saved in Local Storage and restored after a refresh.
- An accessible contact form with labels, validation and a clear success message (no backend is used, so nothing is really sent).
- A responsive layout for desktop, tablet and mobile screens.

## 3. Technologies and Tools

| Technology | Use in this project |
| --- | --- |
| React | Components, state and hooks (`useState`, `useEffect`) |
| React Router | Page routing without full page reloads |
| JavaScript (ES6+) | Application logic and API requests (`fetch`) |
| HTML and CSS | Page structure, layout and responsive design |
| OpenWeatherMap API | Live weather data |
| Local Storage | Saving the temperature unit |
| Vite | Development server and build tool |

## 4. Weather API Selection

The project uses the **OpenWeatherMap "Current Weather Data" API**:

```text
https://api.openweathermap.org/data/2.5/weather
```

I chose it because it returns real weather data in JSON, it has a free plan, and its documentation is clear. A request looks like this:

```text
GET https://api.openweathermap.org/data/2.5/weather?q=London,GB&units=metric&appid=YOUR_KEY
```

The app always asks for metric units (Celsius). When the user switches to Fahrenheit, the app converts the number on screen with `F = C × 9/5 + 32`, so no extra request is needed. JSONPlaceholder is not used because it does not provide weather data.

## 5. Project Folder Structure

```text
weather-app/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Icons.jsx
│   │   ├── Navbar.jsx
│   │   └── WeatherCard.jsx
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   └── NotFound.jsx
│   ├── services/
│   │   └── weatherService.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 6. Installation Requirements

- Node.js version 18 or newer (version 20 or newer is recommended). Check with `node -v`.
- npm (installed together with Node.js). Check with `npm -v`.
- Git (only needed for the GitHub upload). Check with `git --version`.
- A free OpenWeatherMap account and API key.

## 7. Run the Project Locally

1. Open a terminal in the project folder (the folder that contains `package.json`).
2. Install the dependencies:

   ```bash
   npm install
   ```

3. Create your environment file from the example:

   ```bash
   # macOS / Linux / Git Bash
   cp .env.example .env

   # Windows Command Prompt
   copy .env.example .env

   # Windows PowerShell
   Copy-Item .env.example .env
   ```

4. Open `.env` in a text editor and paste your API key (see section 8).
5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the address shown in the terminal, usually `http://localhost:5173`.

To make a production build, run `npm run build`. To preview it, run `npm run preview`.

## 8. Get and Configure the API Key

1. Go to <https://openweathermap.org> and create a free account.
2. Confirm your email address.
3. Open <https://home.openweathermap.org/api_keys> and copy your default key (or create a new one).
4. Paste the key into your `.env` file.
5. Stop the dev server (`Ctrl + C`) and run `npm run dev` again. Vite only reads `.env` when it starts.

**Note:** A new key can take some time (up to a couple of hours) to become active. Until then the app shows the message "The API key was not accepted". This is not a bug in the app. Wait a while and press "Try again".

## 9. Environment Variables

| Variable | Description |
| --- | --- |
| `VITE_OPENWEATHER_API_KEY` | Your OpenWeatherMap API key |

Example `.env` file:

```text
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

Important: the `.env` file is listed in `.gitignore` and must **never** be uploaded to GitHub. Only `.env.example` (which has no real key) is uploaded. Because this is a front-end app, the key is still visible in the browser's network requests when the app runs. For a real public product, requests should go through a small backend server. For this assignment, the free key is kept out of the source code and out of Git.

## 10. Upload to GitHub

1. Create an empty **public** repository on GitHub (<https://github.com/new>). Do not add a README, `.gitignore` or licence there, because the project already has them.
2. In the project folder, run these commands. Replace `YOUR-USERNAME` and the repository name with your own.

   ```bash
   git init
   git add .
   git status
   ```

   Check that `node_modules` and `.env` do **not** appear in the list. Then continue:

   ```bash
   git commit -m "Add multi-page React weather application"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/weather-app.git
   git push -u origin main
   ```

3. If Git asks for a password, use a GitHub personal access token or sign in through your browser or GitHub Desktop.

### Check that the repository is public

- Open the repository link in a private/incognito browser window where you are not logged in to GitHub. You should see the files.
- Or run `git ls-remote https://github.com/YOUR-USERNAME/weather-app.git`. It should list the branch without asking for a login.
- On GitHub, go to **Settings → General → Danger Zone** and check that the visibility is **Public**.
- Open `.env` in the repository file list. It should not exist. Only `.env.example` should be there.

If you ever pushed a real API key by mistake, delete that key in your OpenWeatherMap account and create a new one.
