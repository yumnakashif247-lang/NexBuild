
import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function VerifyEmail() {
  const [token, setToken] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function verify(e) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await api.post("/auth/verify-email", {
        token: token.trim()
      });

      setMessage(
        response.data.message ||
        "Email verified successfully. You can now log in."
      );

      setToken("");

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Verification failed. Please request a new verification email."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="simple-page">
      <div className="auth-card centered">
        <div className="success-symbol">✉</div>

        <span className="eyebrow">EMAIL VERIFICATION</span>

        <h2>Verify your email address</h2>

        <p className="muted">
          Enter the verification token from your NexBuild email.
        </p>

        <form className="form-stack" onSubmit={verify}>
          <label>
            Verification token

            <input
              value={token}
              onChange={(e) => setToken(e.target.value)}
              required
              placeholder="Paste your verification token"
            />
          </label>

          {error && (
            <p className="form-error">{error}</p>
          )}

          {message && (
            <p className="form-notice">{message}</p>
          )}

          <button
            className="primary-btn full-btn"
            disabled={loading}
          >
            {loading ? "Verifying..." : "Verify Email"}
          </button>
        </form>

        <p className="auth-bottom">
          Already verified? <Link to="/login">Log in</Link>
        </p>
      </div>
    </main>
  );
}
