
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Package, Plus, UserCircle } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("nexbuildUser") || "null");

  function closeMenu() {
    setOpen(false);
  }

  const dashboard =
    user?.accountType === "vendor"
      ? "/vendor-dashboard"
      : "/individual-dashboard";

  return (
    <header className="navbar">
      <div className="nav-inner container">

        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-icon">
            <Package size={23} />
          </span>
          <span>NEX<span>BUILD</span></span>
        </Link>

        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={`nav-links ${open ? "nav-open" : ""}`}>

          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/marketplace" onClick={closeMenu}>
            Marketplace
          </NavLink>

          <NavLink to="/pricing" onClick={closeMenu}>
            Pricing
          </NavLink>

          {/* Login always visible */}
          <NavLink to="/login" onClick={closeMenu}>
            Login
          </NavLink>

          {user && (
            <Link to={dashboard} onClick={closeMenu}>
              <UserCircle size={17} />
              My Dashboard
            </Link>
          )}

          {user?.accountType === "vendor" && (
            <Link
              to="/add-material"
              className="nav-sell"
              onClick={closeMenu}
            >
              <Plus size={17} />
              List Material
            </Link>
          )}

          {!user && (
            <Link
              to="/register"
              className="nav-sell"
              onClick={closeMenu}
            >
              Create Account
            </Link>
          )}

        </nav>
      </div>
    </header>
  );
}
