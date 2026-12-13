
import { Link } from "react-router-dom";
import { Package } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-icon"><Package size={22} /></span>
            <span>NEX<span>BUILD</span></span>
          </Link>
          <p>
            Reuse Resources. Rebuild the Future.
            Connecting surplus construction materials with new opportunities.
          </p>
        </div>

        <div>
          <h4>Explore</h4>
          <Link to="/marketplace">Marketplace</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/register">Create Account</Link>
        </div>

        <div>
          <h4>Accounts</h4>
          <Link to="/register?type=individual">Individual Account</Link>
          <Link to="/register?type=vendor">Vendor Account</Link>
          <Link to="/login">Login</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          © 2026 NexBuild. Reuse Resources. Rebuild the Future.
        </div>
      </div>
    </footer>
  );
}
