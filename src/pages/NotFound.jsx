import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page">
      <h1>Page not found</h1>
      <p className="lead">
        The page you are looking for does not exist. <Link to="/">Go back to the home page.</Link>
      </p>
    </div>
  );
}
