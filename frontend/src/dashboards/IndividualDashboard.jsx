
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  MessageCircle,
  Search,
  MapPin,
  ArrowRight,
  ShoppingBag,
  Clock,
  CheckCircle2,
  CircleUserRound,
  LogOut,
  Sparkles,
  Crown
} from "lucide-react";
import api from "../services/api";

export default function IndividualDashboard() {
  const user = JSON.parse(
    localStorage.getItem("nexbuildUser") || "null"
  );

  const [enquiries, setEnquiries] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const token = localStorage.getItem("nexbuildToken");

        if (!token) {
          setError("Please log in to access your dashboard.");
          return;
        }

        const response = await api.get("/enquiries/my", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (active) {
          setEnquiries(response.data.enquiries || []);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
            "Could not load enquiries. Please check your connection."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    load();

    return () => {
      active = false;
    };
  }, []);

  function logout() {
    localStorage.removeItem("nexbuildToken");
    localStorage.removeItem("nexbuildUser");
    window.location.href = "/";
  }

  const completedEnquiries = enquiries.filter(
    item => ["completed", "accepted", "resolved"].includes(
      String(item.status || "").toLowerCase()
    )
  ).length;

  const pendingEnquiries = enquiries.filter(
    item => ["pending", "sent"].includes(
      String(item.status || "sent").toLowerCase()
    )
  ).length;

  function getStatusClass(status) {
    const value = String(status || "sent").toLowerCase();

    if (["completed", "accepted", "resolved"].includes(value)) {
      return "individual-status-success";
    }

    if (["rejected", "cancelled"].includes(value)) {
      return "individual-status-danger";
    }

    return "individual-status-pending";
  }

  return (
    <main className="section container individual-dashboard">

      {/* Dashboard Header */}
      <div className="individual-topbar">
        <div className="individual-profile">
          <div className="individual-avatar">
            <CircleUserRound size={30} />
          </div>

          <div>
            <span className="eyebrow">NEXBUILD MEMBER PORTAL</span>
            <h1>
              Welcome back, <span>{user?.name || "Member"}</span>
            </h1>
            <p>Manage your construction material enquiries in one place.</p>
          </div>
        </div>

        <button
          className="outline-dark-btn individual-logout"
          onClick={logout}
        >
          <LogOut size={17} />
          Logout
        </button>
      </div>

      {/* Welcome Banner */}
      <section className="individual-hero">
        <div className="individual-hero-content">
          <span className="individual-hero-tag">
            <Sparkles size={15} />
            YOUR CONSTRUCTION MARKETPLACE
          </span>

          <h2>
            Find the right materials.
            <br />
            <span>Make every project count.</span>
          </h2>

          <p>
            Discover surplus construction materials, compare prices
            and connect directly with vendors.
          </p>

          <Link to="/marketplace" className="individual-hero-btn">
            Explore Marketplace
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="individual-hero-decoration">
          <Package size={115} strokeWidth={1.1} />
          <div className="hero-decoration-small">
            <ShoppingBag size={25} />
            <span>Smart Material Shopping</span>
          </div>
        </div>
      </section>

{/* Individual Premium Upgrade */}
<section className="individual-premium-card">
  <div className="individual-premium-content">
    <span className="individual-premium-tag">
      <Crown size={16} />
      NEXBUILD PREMIUM
    </span>

    <h2>Get more from your NexBuild experience.</h2>

    <p>
      Upgrade to Individual Premium and enjoy an enhanced
      marketplace experience with premium member benefits.
    </p>

    <div className="individual-premium-price">
      <strong>Rs. 1,499</strong>
      <span>/ month</span>
    </div>

    <Link to="/pricing" className="individual-premium-btn">
      Explore Premium Plan
      <ArrowRight size={18} />
    </Link>
  </div>

  <div className="individual-premium-decoration">
    <Crown size={90} strokeWidth={1.2} />
    <span>BUILD SMARTER</span>
  </div>
</section>

      {/* Statistics */}
      <div className="individual-section-title">
        <div>
          <span className="eyebrow">ACCOUNT OVERVIEW</span>
          <h2>Your activity</h2>
        </div>
      </div>

      <div className="individual-stats-grid">

        <div className="individual-stat-card">
          <div className="individual-stat-icon purple">
            <MessageCircle size={23} />
          </div>
          <span>Total enquiries</span>
          <strong>{enquiries.length}</strong>
          <small>All your vendor conversations</small>
        </div>

        <div className="individual-stat-card">
          <div className="individual-stat-icon orange">
            <Clock size={23} />
          </div>
          <span>Pending enquiries</span>
          <strong>{pendingEnquiries}</strong>
          <small>Waiting for an update</small>
        </div>

        <div className="individual-stat-card">
          <div className="individual-stat-icon green">
            <CheckCircle2 size={23} />
          </div>
          <span>Completed / accepted</span>
          <strong>{completedEnquiries}</strong>
          <small>Successfully handled enquiries</small>
        </div>

        <div className="individual-stat-card">
          <div className="individual-stat-icon blue">
            <MapPin size={23} />
          </div>
          <span>Your location</span>
          <strong className="individual-city">
            {user?.city || "Not provided"}
          </strong>
          <small>Registered account location</small>
        </div>

      </div>

      {/* Quick Actions */}
      <div className="individual-section-title">
        <div>
          <span className="eyebrow">QUICK ACCESS</span>
          <h2>What would you like to do?</h2>
        </div>
      </div>

      <div className="individual-actions-grid">

        <Link to="/marketplace" className="individual-action-card">
          <div className="individual-action-icon">
            <Search size={25} />
          </div>

          <div>
            <h3>Browse materials</h3>
            <p>Explore available construction materials and prices.</p>
          </div>

          <ArrowRight size={20} className="individual-action-arrow" />
        </Link>

        <Link to="/marketplace" className="individual-action-card">
          <div className="individual-action-icon gold">
            <ShoppingBag size={25} />
          </div>

          <div>
            <h3>Find vendors</h3>
            <p>Discover sellers and contact them about their listings.</p>
          </div>

          <ArrowRight size={20} className="individual-action-arrow" />
        </Link>

      </div>

      {/* Enquiries */}
      <section className="dashboard-panel individual-enquiries-panel">

        <div className="panel-heading">
          <div>
            <span className="eyebrow">YOUR COMMUNICATIONS</span>
            <h2>My enquiries</h2>
          </div>

          <Link to="/marketplace" className="individual-browse-link">
            Find more materials
            <ArrowRight size={16} />
          </Link>
        </div>

        {error && <p className="form-error">{error}</p>}

        {loading ? (
          <p className="muted">Loading your enquiries...</p>
        ) : enquiries.length > 0 ? (
          <div className="individual-enquiry-list">
            {enquiries.map(item => (
              <div className="individual-enquiry-card" key={item._id}>

                <div className="individual-enquiry-icon">
                  <Package size={23} />
                </div>

                <div className="individual-enquiry-details">
                  <h3>
                    {item.material?.name || "Material enquiry"}
                  </h3>

                  <p>{item.message}</p>

                  <small>
                    {item.material?.category || "Construction material"}
                  </small>
                </div>

                <span className={`individual-status ${getStatusClass(item.status)}`}>
                  {item.status || "Sent"}
                </span>

              </div>
            ))}
          </div>
        ) : (
          !error && (
            <div className="empty-state individual-empty-state">
              <div className="individual-empty-icon">
                <MessageCircle size={34} />
              </div>

              <h3>No enquiries yet</h3>

              <p>
                When you contact a vendor, your conversations
                and enquiry updates will appear here.
              </p>

              <Link to="/marketplace" className="primary-btn">
                <Search size={17} />
                Explore marketplace
              </Link>
            </div>
          )
        )}

      </section>

      {/* Bottom Information */}
      <div className="individual-footer-note">
        <Package size={20} />
        <p>
          <strong>NexBuild Marketplace</strong>
          <span>Connecting buyers and vendors for smarter construction.</span>
        </p>
      </div>

    </main>
  );
}
