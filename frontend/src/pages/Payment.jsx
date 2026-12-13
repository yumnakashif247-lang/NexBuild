
import { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { CreditCard, Building2, Wallet } from "lucide-react";
import api from "../services/api";

export default function Payment() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const purpose = params.get("purpose") || "subscription";
  const amount = Number(params.get("amount") || 1499);
  const materialId = params.get("materialId") || "";

  const [method, setMethod] = useState("Bank Transfer");
  const [reference, setReference] = useState("");
  const [proof, setProof] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setNotice("");

    const token = localStorage.getItem("nexbuildToken");

    if (!token) {
      setError("Please login before submitting a payment.");
      return;
    }

    if (!reference.trim()) {
      setError("Enter your transaction reference.");
      return;
    }

    setLoading(true);

    try {
      const data = new FormData();
      data.append("purpose", purpose);
      data.append("amount", String(amount));
      data.append("method", method);
      data.append("reference", reference.trim());

      if (materialId) data.append("materialId", materialId);
      if (proof) data.append("proof", proof);

      const response = await api.post("/payments/submit", data, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setNotice(
        response.data.message ||
        "Payment submitted. It is awaiting verification."
      );
    } catch (err) {
      setError(err.response?.data?.message || "Payment submission failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="simple-page">
      <div className="auth-card payment-card">
        <span className="eyebrow">NEXBUILD BILLING</span>
        <h2>Payment submission</h2>
        <p className="muted">
          Submit your transaction information for verification.
        </p>

        <div className="payment-summary">
          <span>{purpose === "listing" ? "Material listing fee" : "Subscription payment"}</span>
          <strong>PKR {amount.toLocaleString("en-PK")}</strong>
        </div>

        <form className="form-stack" onSubmit={submit}>
          <label>Payment method
            <select value={method} onChange={e => setMethod(e.target.value)}>
              <option>Bank Transfer</option>
              <option>JazzCash</option>
              <option>Easypaisa</option>
            </select>
          </label>

          <label>Transaction reference
            <input
              value={reference}
              onChange={e => setReference(e.target.value)}
              placeholder="Enter the transaction reference"
              required
            />
          </label>

          <label>Payment proof (optional)
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={e => setProof(e.target.files?.[0] || null)}
            />
          </label>

          {error && <p className="form-error">{error}</p>}
          {notice && <p className="form-notice">{notice}</p>}

          <button className="primary-btn full-btn" disabled={loading}>
            {loading ? "Submitting..." : "Submit payment for verification"}
          </button>
        </form>

        <p className="demo-note">
          Payment status remains pending until an authorised payment gateway
          confirms the transaction or an administrator verifies it.
          Do not upload card PINs, passwords or OTPs.
        </p>

        <Link to="/pricing" className="text-link">Back to pricing</Link>
      </div>
    </main>
  );
}
