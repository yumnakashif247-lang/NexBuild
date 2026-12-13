
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { UserRound, Store, User, Mail, Phone, Lock, MapPin, Building2 } from "lucide-react";
import api from "../services/api";

export default function Register() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const initialType = params.get("type") === "vendor" ? "vendor" : "individual";

  const [type, setType] = useState(initialType);
  const [form, setForm] = useState({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    city: "Karachi",
    address: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    setError("");

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/auth/register", {
        name: form.name,
        businessName: type === "vendor" ? form.businessName : "",
        email: form.email,
        phone: form.phone,
        city: form.city,
        address: form.address,
        password: form.password,
        accountType: type
      });

      if (response.data.emailSent) {
  navigate("/verify-email", {
    state: {
      email: form.email,
      message: response.data.message
    }
  });
} else {
  setError(response.data.message);
}
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not connect to the registration server. Start the backend and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-layout">
      <section className="auth-side">
        <span className="eyebrow">JOIN THE NEXBUILD MARKETPLACE</span>
        <h1>Give surplus<br /><span>materials value.</span></h1>
        <p>
          Create your account to discover construction materials,
          connect with vendors or sell your surplus stock.
        </p>
        <div className="auth-benefits">
          <span><UserRound size={17} /> Individual buyer accounts</span>
          <span><Store size={17} /> Vendor business accounts</span>
          <span><Lock size={17} /> Secure account registration</span>
        </div>
      </section>

      <section className="auth-main">
        <div className="auth-card">
          <span className="eyebrow">CREATE YOUR ACCOUNT</span>
          <h2>Get started with NexBuild</h2>
          <p className="muted">First, choose the type of account you need.</p>

          <div className="account-options">
            <button
              type="button"
              className={`account-option ${type === "individual" ? "selected" : ""}`}
              onClick={() => setType("individual")}
            >
              <UserRound size={24} />
              <strong>Individual</strong>
              <small>Buy materials and contact sellers</small>
            </button>

            <button
              type="button"
              className={`account-option ${type === "vendor" ? "selected" : ""}`}
              onClick={() => setType("vendor")}
            >
              <Store size={24} />
              <strong>Vendor / Business</strong>
              <small>List surplus materials for sale</small>
            </button>
          </div>

          <form className="form-stack" onSubmit={submit}>
            {type === "vendor" && (
              <label>Business name
                <span className="input-icon"><Building2 size={17} />
                  <input name="businessName" value={form.businessName} onChange={update} placeholder="Your business name" required />
                </span>
              </label>
            )}

            <label>{type === "vendor" ? "Contact person" : "Full name"}
              <span className="input-icon"><User size={17} />
                <input name="name" value={form.name} onChange={update} placeholder="Enter your name" required />
              </span>
            </label>

            <label>Email address
              <span className="input-icon"><Mail size={17} />
                <input type="email" name="email" value={form.email} onChange={update} placeholder="name@example.com" required />
              </span>
            </label>

            <label>Phone number
              <span className="input-icon"><Phone size={17} />
                <input name="phone" value={form.phone} onChange={update} placeholder="03XXXXXXXXX" required />
              </span>
            </label>

            <div className="form-two">
              <label>City
                <span className="input-icon"><MapPin size={17} />
                  <input name="city" value={form.city} onChange={update} required />
                </span>
              </label>
              <label>Area / Address
                <input name="address" value={form.address} onChange={update} placeholder="Area name" required />
              </label>
            </div>

            <label>Password
              <span className="input-icon"><Lock size={17} />
                <input type="password" name="password" value={form.password} onChange={update} minLength={8} placeholder="At least 8 characters" required />
              </span>
            </label>

            <label>Confirm password
              <span className="input-icon"><Lock size={17} />
                <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={update} minLength={8} placeholder="Enter password again" required />
              </span>
            </label>

            {error && <p className="form-error">{error}</p>}

            <button className="primary-btn full-btn" disabled={loading}>
              {loading ? "Creating account..." : `Create ${type === "vendor" ? "Vendor" : "Individual"} Account`}
            </button>
          </form>

          <p className="auth-bottom">
            Already registered? <Link to="/login">Login here</Link>
          </p>
          <p className="demo-note">
            Your password is sent securely to the backend for hashing. It should never be saved in browser storage.
          </p>
        </div>
      </section>
    </main>
  );
}
