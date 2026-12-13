
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import api from "../services/api";

export default function MaterialDetails() {
  const { id } = useParams();

  const [item, setItem] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const response = await api.get(`/materials/${id}`);
        setItem(response.data.material);
      } catch {
        setError("This material could not be loaded. It may have been removed.");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id]);

  async function sendEnquiry(e) {
    e.preventDefault();
    setError("");
    setNotice("");

    const token = localStorage.getItem("nexbuildToken");

    if (!token) {
      setError("Please login to contact the vendor.");
      return;
    }

    try {
      await api.post(
        "/enquiries",
        { materialId: id, message },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage("");
      setNotice("Your enquiry has been sent to the vendor.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not send your enquiry.");
    }
  }

  if (loading) return <main className="simple-page">Loading material details...</main>;

  if (!item) {
    return (
      <main className="simple-page">
        <div className="auth-card centered">
          <h2>Material unavailable</h2>
          <p>{error}</p>
          <Link to="/marketplace" className="primary-btn">Back to marketplace</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="section container detail-layout">
      <div>
        <img
          className="detail-image"
          src={item.images?.[0] || "/material-placeholder.png"}
          alt={item.name}
        />

        {item.images?.length > 1 && (
          <div className="detail-thumbnails">
            {item.images.slice(1).map((image, index) => (
              <img key={index} src={image} alt={`${item.name} ${index + 2}`} />
            ))}
          </div>
        )}
      </div>

      <div className="detail-info">
        <span className="eyebrow">{item.category}</span>
        <h1>{item.name}</h1>

        <h2>PKR {Number(item.price).toLocaleString("en-PK")}</h2>

        <p>{item.description}</p>

        <div className="detail-facts">
          <p><strong>Quantity:</strong> {item.quantity} {item.unit || ""}</p>
          <p><strong>Condition:</strong> {item.condition}</p>
          <p><strong>Quality:</strong> {item.quality}</p>
          <p><strong>Location:</strong> {item.location}, {item.city}</p>
        </div>

        <div className="seller-box">
          <ShieldCheck size={23} />
          <div>
            <strong>{item.vendor?.businessName || item.vendor?.name || "NexBuild vendor"}</strong>
            <small>Seller profile</small>
          </div>
        </div>

        <form className="form-stack" onSubmit={sendEnquiry}>
          <label>
            <span><MessageCircle size={16} /> Contact this vendor</span>
            <textarea
              rows="4"
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Ask about availability, quality, collection or other details..."
              required
            />
          </label>

          {error && <p className="form-error">{error}</p>}
          {notice && <p className="form-notice">{notice}</p>}

          <button className="primary-btn full-btn">Send enquiry</button>
        </form>

        <Link to="/marketplace" className="text-link">Back to marketplace</Link>
      </div>
    </main>
  );
}
