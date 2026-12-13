
import { useState } from "react";
import {
  Link,
  useNavigate,
  useSearchParams
} from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import api from "../services/api";

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const verified = searchParams.get("verified") === "1";

  async function submit(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email: email.trim().toLowerCase(),
        password
      });

      if (!response.data.token || !response.data.user) {
        throw new Error(
          "The server returned an incomplete login response."
        );
      }

      const user = response.data.user;

      // Save login session
      localStorage.setItem(
        "nexbuildToken",
        response.data.token
      );

      localStorage.setItem(
        "nexbuildUser",
        JSON.stringify(user)
      );

      // Open dashboard according to account type
      if (user.accountType === "vendor") {
        navigate("/vendor-dashboard", { replace: true });
      } else if (user.accountType === "individual") {
        navigate("/individual-dashboard", { replace: true });
      } else {
        setError("Invalid account type. Please contact support.");
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Login failed. Check your details and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-layout">

      <section className="auth-side">
        <span className="eyebrow">WELCOME TO NEXBUILD</span>

        <h1>
          Your marketplace.
          <br />
          <span>Your materials.</span>
        </h1>

        <p>
          Login to browse available construction materials,
          manage listings and connect with buyers or sellers.
        </p>
      </section>

      <section className="auth-main">
        <div className="auth-card">

          <span className="eyebrow">ACCOUNT ACCESS</span>

          <h2>Welcome back</h2>

          <p className="muted">
            Enter your registered account details.
          </p>

          {verified && (
            <p className="form-notice">
              Your email has been verified successfully.
              You can now log in to NexBuild.
            </p>
          )}

          <form className="form-stack" onSubmit={submit}>

            <label>
              Email address

              <span className="input-icon">
                <Mail size={17} />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="name@example.com"
                />
              </span>
            </label>

            <label>
              Password

              <span className="input-icon">
                <Lock size={17} />

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Your password"
                />
              </span>
            </label>

            {error && (
              <p className="form-error">{error}</p>
            )}

            <button
              type="submit"
              className="primary-btn full-btn"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Login to NexBuild"}
            </button>

          </form>

          <p className="auth-bottom">
            Don't have an account?{" "}
            <Link to="/register">Register now</Link>
          </p>

        </div>
      </section>

    </main>
  );
}
