
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UploadCloud, X } from "lucide-react";
import api from "../services/api";

const initialForm = {
  name: "",
  category: "Bricks & Blocks",
  price: "",
  quantity: "",
  unit: "pieces",
  condition: "Unused surplus",
  quality: "",
  location: "",
  city: "Karachi",
  description: ""
};

export default function AddMaterial() {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [images, setImages] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function chooseImages(e) {
    const selected = Array.from(e.target.files || []);
    const combined = [...images, ...selected];

    if (combined.length > 5) {
      setError("You can upload a maximum of five photos.");
      return;
    }

    if (combined.some(file => !file.type.startsWith("image/"))) {
      setError("Only image files are allowed.");
      return;
    }

    if (combined.some(file => file.size > 5 * 1024 * 1024)) {
      setError("Each photo must be 5 MB or smaller.");
      return;
    }

    setError("");
    setImages(combined);
    e.target.value = "";
  }

  function removeImage(index) {
    setImages(images.filter((_, i) => i !== index));
  }

  async function submit(e) {
    e.preventDefault();
    setError("");

    const token = localStorage.getItem("nexbuildToken");

    if (!token) {
      setError("Please login with your vendor account first.");
      return;
    }

    if (images.length === 0) {
      setError("Please upload at least one real material photo.");
      return;
    }

    setLoading(true);

    try {
      const data = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        data.append(key, value);
      });

      images.forEach(file => data.append("images", file));

      const response = await api.post("/materials", data, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.data.paymentRequired) {
        navigate(`/payment?purpose=listing&materialId=${response.data.materialId}&amount=500`);
      } else {
        navigate("/vendor-dashboard");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to create listing. Check your vendor account and backend connection."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="section container">
      <div className="page-heading">
        <span className="eyebrow">VENDOR WORKSPACE</span>
        <h1>Add a material <span>listing</span></h1>
        <p>Give buyers accurate information about the surplus materials you are selling.</p>
      </div>

      <form className="listing-form" onSubmit={submit}>
        <div className="form-section">
          <h2>Material details</h2>

          <div className="form-grid">
            <label>Material name
              <input name="name" value={form.name} onChange={update} placeholder="e.g. Red clay bricks" required />
            </label>

            <label>Category
              <select name="category" value={form.category} onChange={update}>
                <option>Bricks & Blocks</option>
                <option>Tiles & Flooring</option>
                <option>Doors & Windows</option>
                <option>Pipes & Plumbing</option>
                <option>Tools & Equipment</option>
                <option>Other Materials</option>
              </select>
            </label>

            <label>Price (PKR)
              <input type="number" min="1" name="price" value={form.price} onChange={update} placeholder="Enter price" required />
            </label>

            <label>Quantity available
              <div className="form-two">
                <input name="quantity" value={form.quantity} onChange={update} placeholder="e.g. 500" required />
                <select name="unit" value={form.unit} onChange={update}>
                  <option>pieces</option>
                  <option>sq. ft.</option>
                  <option>meters</option>
                  <option>bags</option>
                  <option>tons</option>
                  <option>sets</option>
                </select>
              </div>
            </label>

            <label>Condition
              <select name="condition" value={form.condition} onChange={update}>
                <option>Unused surplus</option>
                <option>New</option>
                <option>Good</option>
                <option>Used</option>
                <option>Needs inspection</option>
              </select>
            </label>

            <label>Quality details
              <input name="quality" value={form.quality} onChange={update} placeholder="Describe quality and condition" required />
            </label>

            <label>Area / Location
              <input name="location" value={form.location} onChange={update} placeholder="e.g. Gulshan-e-Iqbal" required />
            </label>

            <label>City
              <input name="city" value={form.city} onChange={update} required />
            </label>

            <label className="wide-field">Full material description
              <textarea
                name="description"
                rows="5"
                value={form.description}
                onChange={update}
                placeholder="Explain the material's source, measurements, quality, condition and collection details..."
                required
              />
            </label>
          </div>
        </div>

        <div className="form-section">
          <h2>Upload material photographs</h2>
          <p className="muted">Upload up to five clear photographs of the actual material.</p>

          <label className="upload-area">
            <UploadCloud size={32} />
            <strong>Choose photographs</strong>
            <span>PNG, JPG or WEBP · Maximum 5 photos · 5 MB each</span>
            <input type="file" accept="image/*" multiple onChange={chooseImages} />
          </label>

          <div className="preview-grid">
            {images.map((file, index) => (
              <div className="preview-item" key={`${file.name}-${index}`}>
                <img src={URL.createObjectURL(file)} alt={file.name} />
                <button type="button" onClick={() => removeImage(index)} aria-label="Remove photo">
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="listing-submit">
          <div>
            <strong>Listing fee: PKR 500</strong>
            <p className="muted">The listing is not published until payment verification is complete.</p>
          </div>
          <button className="primary-btn" disabled={loading}>
            {loading ? "Submitting..." : "Continue to listing payment"}
          </button>
        </div>
      </form>
    </main>
  );
}
