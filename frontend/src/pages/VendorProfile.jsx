
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { MapPin, Phone, Package, MessageCircle, Store } from "lucide-react";
import "./VendorProfile.css";

const API = "http://localhost:5000";

function VendorProfile() {
  const { vendorId } = useParams();

  const [vendor, setVendor] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadVendor = async () => {
      try {
        const response = await fetch(
          `${API}/api/materials/vendor/${vendorId}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Vendor not found");
        }

        setVendor(data.vendor);
        setMaterials(data.materials || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadVendor();
  }, [vendorId]);

  if (loading) {
    return <div className="vendor-loading">Loading vendor profile...</div>;
  }

  if (error) {
    return <div className="vendor-error">{error}</div>;
  }

  if (!vendor) return null;

  return (
    <div className="vendor-profile-page">

      <header className="vendor-profile-header">
        <Link to="/" className="vendor-logo">
          <Store size={25} />
          NexBuild
        </Link>

        <Link to="/marketplace" className="back-market">
          Browse Marketplace
        </Link>
      </header>

      <section className="vendor-cover">
        <div className="vendor-avatar">
          <Store size={38} />
        </div>

        <div className="vendor-information">
          <span className="vendor-label">NEXBUILD VENDOR</span>

          <h1>
            {vendor.businessName || vendor.name}
          </h1>

          <p>{vendor.name}</p>

          <div className="vendor-meta">
            <span>
              <MapPin size={17} />
              {vendor.city || vendor.address || "Location not provided"}
            </span>

            <span>
              <Package size={17} />
              {materials.length} Active Listings
            </span>
          </div>
        </div>

        <Link
          to={`/login?redirect=${encodeURIComponent(
            `/vendor/${vendorId}`
          )}`}
          className="contact-vendor-button"
        >
          <MessageCircle size={18} />
          Contact Vendor
        </Link>
      </section>

      <section className="vendor-products-section">
        <div className="vendor-section-heading">
          <div>
            <span>VENDOR COLLECTION</span>
            <h2>Available Materials</h2>
            <p>Explore materials listed by this vendor.</p>
          </div>

          <strong>{materials.length} Products</strong>
        </div>

        {materials.length === 0 ? (
          <div className="vendor-empty">
            <Package size={42} />
            <h3>No active materials yet</h3>
            <p>This vendor has not published any materials.</p>
          </div>
        ) : (
          <div className="vendor-material-grid">
            {materials.map((item) => (
              <article className="vendor-material-card" key={item._id}>
                <div className="vendor-material-image">
                  {item.images?.length > 0 ? (
                    <img
                      src={`${API}${item.images[0]}`}
                      alt={item.name}
                    />
                  ) : (
                    <Package size={40} />
                  )}
                </div>

                <div className="vendor-material-content">
                  <span className="vendor-category">
                    {item.category}
                  </span>

                  <h3>{item.name}</h3>

                  <p>{item.description}</p>

                  <div className="vendor-price">
                    PKR {Number(item.price).toLocaleString("en-PK")}
                    <small> / {item.unit}</small>
                  </div>

                  <div className="vendor-product-meta">
                    <span>{item.quantity} {item.unit}</span>
                    <span>{item.condition}</span>
                  </div>

                  <Link
                    to={`/material/${item._id}`}
                    className="view-material-button"
                  >
                    View Material
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="vendor-profile-footer">
        Reuse Resources. Rebuild the Future. — NexBuild
      </footer>

    </div>
  );
}

export default VendorProfile;
