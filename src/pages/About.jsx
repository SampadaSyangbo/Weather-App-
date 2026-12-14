export default function About() {
  return (
    <div className="page">
      <h1>About This App</h1>
      <div className="card prose">
        <p>
          This is a simple weather application. It shows the current temperature, humidity and
          weather conditions for a city chosen from a list. The data comes from a real weather
          service, so the information is live.
        </p>
        <p>
          The temperature can be shown in Celsius or Fahrenheit. The app remembers your choice, so
          it is still there when you refresh the page or open the app again.
        </p>

        <h2>Technologies and tools</h2>
        <ul>
          <li>
            <strong>React</strong> – builds the user interface from small components and handles
            state with hooks such as <code>useState</code> and <code>useEffect</code>.
          </li>
          <li>
            <strong>React Router</strong> – gives the app three pages without reloading the browser.
          </li>
          <li>
            <strong>CSS</strong> – used for the layout, colours and responsive design.
          </li>
          <li>
            <strong>OpenWeatherMap API</strong> – the REST API that provides the weather data.
          </li>
          <li>
            <strong>Local Storage</strong> – saves the temperature unit in the browser.
          </li>
          <li>
            <strong>Vite</strong> – the development server and build tool.
          </li>
        </ul>
      </div>
    </div>
  );
}
