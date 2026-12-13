
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  MessageCircle,
  PlusCircle,
  Crown,
  ArrowRight,
  MapPin,
  Clock,
  CheckCircle2,
  Store,
  LogOut,
  Sparkles,
  TrendingUp
} from "lucide-react";
import api from "../services/api";

function getImageUrl(image) {
  if (!image) return "/material-placeholder.png";

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  const backendURL = (
    api.defaults.baseURL || "http://localhost:5000/api"
  )
    .replace(/\/api\/?$/, "")
    .replace(/\/$/, "");

  if (image.startsWith("/uploads/")) {
    return `${backendURL}${image}`;
  }

  if (image.startsWith("uploads/")) {
    return `${backendURL}/${image}`;
  }

  return `${backendURL}/uploads/${image}`;
}

export default function VendorDashboard() {
  const user = JSON.parse(
    localStorage.getItem("nexbuildUser") || "null"
  );

  const [listings, setListings] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [listingCount, setListingCount] = useState(0);
  const [isPremium, setIsPremium] = useState(false);
  const [canAddListing, setCanAddListing] = useState(true);
  const [error, setError] = useState("");
  const [enquiryError, setEnquiryError] = useState("");
  const [loading, setLoading] = useState(true);

  const FREE_LIMIT = 3;

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      const token = localStorage.getItem("nexbuildToken");

      if (!token) {
        setError("Please log in to access your vendor dashboard.");
        setLoading(false);
        return;
      }

      const headers = {
        Authorization: `Bearer ${token}`
      };

      const listingResult = await api
        .get("/materials/my", { headers })
        .catch(err => ({ error: err }));

      if (!active) return;

      if (listingResult.error) {
        setError(
          listingResult.error.response?.data?.message ||
          "Could not load your material listings."
        );
      } else {
        const data = listingResult.data;

        setListings(data.materials || []);
        setListingCount(data.listingCount ?? 0);
        setIsPremium(data.isPremium ?? false);
        setCanAddListing(data.canAddListing ?? true);
      }

      const enquiryResult = await api
        .get("/enquiries/vendor", { headers })
        .catch(err => ({ error: err }));

      if (!active) return;

      if (enquiryResult.error) {
        setEnquiryError(
          enquiryResult.error.response?.data?.message ||
          "Could not load buyer enquiries."
        );
      } else {
        setEnquiries(enquiryResult.data.enquiries || []);
      }

      setLoading(false);
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  function logout() {
    localStorage.removeItem("nexbuildToken");
    localStorage.removeItem("nexbuildUser");
    window.location.href = "/";
  }

  const pendingEnquiries = enquiries.filter(item =>
    ["pending", "sent"].includes(
      String(item.status || "").toLowerCase()
    )
  ).length;

  const progress = Math.min(
    100,
    (listingCount / FREE_LIMIT) * 100
  );

  return (
    <main className="section container vendor-dashboard">

      {/* HEADER */}
      <div className="vendor-topbar">
        <div className="vendor-profile">
          <div className="vendor-avatar">
            <Store size={29} />
          </div>

          <div>
            <span className="eyebrow">
              NEXBUILD VENDOR WORKSPACE
            </span>

            <h1>
              Welcome,{" "}
              <span>
                {user?.businessName || user?.name || "Vendor"}
              </span>
            </h1>

            <p>
              Manage your listings, track enquiries and grow your business.
            </p>
          </div>
        </div>

        <button
          className="outline-dark-btn vendor-logout"
          onClick={logout}
        >
          <LogOut size={17} />
          Logout
        </button>
      </div>

      {/* HERO BANNER */}
      <section className="vendor-hero">
        <div className="vendor-hero-content">

          <span className="vendor-hero-tag">
            <Sparkles size={15} />
            YOUR BUSINESS AT A GLANCE
          </span>

          <h2>
            Grow your material business.
            <br />
            <span>Reach more buyers with NexBuild.</span>
          </h2>

          <p>
            Showcase your surplus construction materials,
            connect with customers and manage your business
            from one workspace.
          </p>

          <div className="vendor-hero-actions">
            {canAddListing ? (
              <Link to="/add-material" className="vendor-hero-btn">
                <PlusCircle size={18} />
                Add New Material
              </Link>
            ) : (
              <Link to="/subscription" className="vendor-hero-btn">
                <Crown size={18} />
                Upgrade Your Plan
              </Link>
            )}

            <Link to="/marketplace" className="vendor-secondary-btn">
              View Marketplace
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div className="vendor-hero-decoration">
          <Package size={125} strokeWidth={1.1} />

          <div className="vendor-floating-card">
            <TrendingUp size={22} />
            <span>Business Workspace</span>
          </div>
        </div>
      </section>

      {/* BUSINESS STATISTICS */}
      <div className="vendor-section-title">
        <div>
          <span className="eyebrow">BUSINESS OVERVIEW</span>
          <h2>Your performance</h2>
        </div>
      </div>

      <div className="vendor-stats-grid">

        <div className="vendor-stat-card">
          <div className="vendor-stat-icon blue">
            <Package size={23} />
          </div>

          <span>Total listings</span>
          <strong>{loading ? "..." : listings.length}</strong>
          <small>Your uploaded materials</small>
        </div>

        <div className="vendor-stat-card">
          <div className="vendor-stat-icon purple">
            <MessageCircle size={23} />
          </div>

          <span>Buyer enquiries</span>
          <strong>{loading ? "..." : enquiries.length}</strong>
          <small>Customer communications</small>
        </div>

        <div className="vendor-stat-card">
          <div className="vendor-stat-icon orange">
            <Clock size={23} />
          </div>

          <span>Pending enquiries</span>
          <strong>{loading ? "..." : pendingEnquiries}</strong>
          <small>Awaiting your response</small>
        </div>

        <div className="vendor-stat-card">
          <div className="vendor-stat-icon green">
            <Crown size={23} />
          </div>

          <span>Current plan</span>
          <strong className="vendor-plan-value">
            {isPremium ? "Premium" : "Free"}
          </strong>
          <small>
            {isPremium ? "Premium membership" : "Free membership"}
          </small>
        </div>

      </div>

      {/* PREMIUM SUBSCRIPTION SECTION */}
      {!isPremium && (
        <section className="vendor-subscription-premium">

          <div className="subscription-top">
            <div className="subscription-heading">

              <div className="subscription-crown">
                <Crown size={30} />
              </div>

              <div>
                <span className="subscription-eyebrow">
                  YOUR MEMBERSHIP
                </span>

                <h2>Free Vendor Plan</h2>

                <p>
                  Your starting point to grow on NexBuild.
                </p>
              </div>

            </div>

            <span className="subscription-status">
              FREE PLAN
            </span>
          </div>

          <div className="subscription-main">

            {/* LISTING USAGE */}
            <div className="subscription-usage">

              <div className="subscription-usage-heading">
                <div>
                  <span>LISTING USAGE</span>

                  <h3>
                    {listingCount}
                    <small> / {FREE_LIMIT}</small>
                  </h3>
                </div>

                <div className="subscription-remaining">
                  <strong>
                    {Math.max(0, FREE_LIMIT - listingCount)}
                  </strong>

                  <span>Listings remaining</span>
                </div>
              </div>

              <div className="subscription-progress-track">
                <div
                  className="subscription-progress-value"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p>
                {listingCount >= FREE_LIMIT
                  ? "You have reached your free listing limit."
                  : `You can add ${FREE_LIMIT - listingCount} more free listing(s).`}
              </p>

            </div>

            <div className="subscription-divider" />

            {/* FREE PLAN BENEFITS */}
            <div className="subscription-benefits">

              <span className="subscription-benefits-title">
                YOUR FREE PLAN INCLUDES
              </span>

              <div className="subscription-benefit-list">

                <div>
                  <CheckCircle2 size={17} />
                  <span>Up to 3 material listings</span>
                </div>

                <div>
                  <CheckCircle2 size={17} />
                  <span>Public marketplace visibility</span>
                </div>

                <div>
                  <CheckCircle2 size={17} />
                  <span>Receive buyer enquiries</span>
                </div>

              </div>
            </div>

          </div>

          {/* UPGRADE CTA */}
          <div className="subscription-upgrade">

            <div className="subscription-upgrade-text">

              <div className="subscription-upgrade-icon">
                <Sparkles size={21} />
              </div>

              <div>
                <h3>Ready to grow your business?</h3>

                <p>
                  Unlock more listing capacity with NexBuild Premium.
                </p>
              </div>

            </div>

            <Link
              to="/subscription"
              className="subscription-upgrade-btn"
            >
              <Crown size={17} />
              Explore Premium
              <ArrowRight size={17} />
            </Link>

          </div>

          {listingCount >= FREE_LIMIT && (
            <div className="subscription-limit-notice">
              <Clock size={17} />

              <span>
                Your existing listings remain active.
                Upgrade to add more materials.
              </span>
            </div>
          )}

        </section>
      )}

      {/* MATERIAL LISTINGS */}
      <section className="dashboard-panel vendor-listings-panel">

        <div className="panel-heading">
          <div>
            <span className="eyebrow">YOUR INVENTORY</span>
            <h2>My material listings</h2>
          </div>

          {canAddListing && (
            <Link
              to="/add-material"
              className="vendor-add-link"
            >
              <PlusCircle size={17} />
              Add Material
            </Link>
          )}
        </div>

        {error && <p className="form-error">{error}</p>}

        {loading ? (
          <p className="muted">Loading your listings...</p>
        ) : listings.length > 0 ? (

          <div className="product-grid">

            {listings.map(item => (
              <article className="product-card" key={item._id}>

                <div className="product-image-wrap">
                  <img
                    src={getImageUrl(item.images?.[0])}
                    alt={item.name || "Construction material"}
                    onError={e => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/material-placeholder.png";
                    }}
                  />

                  <span className="condition-label">
                    {item.condition}
                  </span>
                </div>

                <div className="product-info">

                  <span className="product-category">
                    {item.category}
                  </span>

                  <h3>{item.name}</h3>

                  <p className="location-line">
                    <MapPin size={15} />
                    {item.location}, {item.city}
                  </p>

                  <div className="vendor-listing-bottom">

                    <div>
                      <strong>
                        PKR {Number(item.price).toLocaleString("en-PK")}
                      </strong>

                      <small>
                        {item.unit ? `per ${item.unit}` : ""}
                      </small>
                    </div>

                    <span className="status-pill">
                      {item.status || "Active"}
                    </span>

                  </div>

                  <p className="vendor-quantity">
                    Quantity: {item.quantity} {item.unit}
                  </p>

                </div>
              </article>
            ))}

          </div>

        ) : (

          <div className="empty-state">

            <div className="vendor-empty-icon">
              <Package size={35} />
            </div>

            <h3>No material listings yet</h3>

            <p>
              Start showcasing your surplus construction materials
              to reach potential buyers.
            </p>

            {canAddListing && (
              <Link
                to="/add-material"
                className="primary-btn"
              >
                <PlusCircle size={17} />
                Add Your First Material
              </Link>
            )}

          </div>

        )}

      </section>

      {/* BUYER ENQUIRIES */}
      <section className="dashboard-panel vendor-enquiries-panel">

        <div className="panel-heading">
          <div>
            <span className="eyebrow">
              CUSTOMER COMMUNICATION
            </span>

            <h2>Buyer enquiries</h2>
          </div>
        </div>

        {enquiryError && (
          <p className="form-error">{enquiryError}</p>
        )}

        {loading ? (
          <p className="muted">Loading buyer enquiries...</p>
        ) : enquiries.length > 0 ? (

          <div className="vendor-enquiry-list">

            {enquiries.map(item => (
              <div
                className="vendor-enquiry-card"
                key={item._id}
              >

                <div className="vendor-enquiry-icon">
                  <MessageCircle size={22} />
                </div>

                <div className="vendor-enquiry-details">

                  <h3>
                    {item.material?.name || "Material enquiry"}
                  </h3>

                  <p>{item.message}</p>

                  <small>
                    Buyer: {item.buyer?.email || "Buyer"}
                  </small>

                </div>

                <span className="vendor-enquiry-status">
                  {item.status || "New"}
                </span>

              </div>
            ))}

          </div>

        ) : (

          !enquiryError && (
            <div className="empty-state">
              <MessageCircle size={32} />

              <h3>No buyer enquiries yet</h3>

              <p>
                When customers contact you about your listings,
                their enquiries will appear here.
              </p>
            </div>
          )

        )}

      </section>

      {/* FOOTER */}
      <div className="vendor-footer-note">
        <Store size={21} />

        <p>
          <strong>NexBuild Vendor Workspace</strong>

          <span>
            Showcase materials. Connect with buyers. Grow your business.
          </span>
        </p>
      </div>

    </main>
  );
}
