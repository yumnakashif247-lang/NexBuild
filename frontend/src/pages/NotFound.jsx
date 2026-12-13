
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="simple-page">
      <div className="auth-card centered">
        <span className="eyebrow">NEXBUILD</span>
        <h1 className="not-found-number">404</h1>
        <h2>Page not found</h2>
        <p className="muted">The page you requested does not exist.</p>
        <Link to="/" className="primary-btn full-btn">Return to homepage</Link>
      </div>
    </main>
  );
}
