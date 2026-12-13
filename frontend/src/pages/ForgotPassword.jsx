
import { useState } from "react";
import { Link } from "react-router-dom";
import { Package, Mail, ArrowLeft, Send } from "lucide-react";
import "./Auth.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert("Password reset request interface is ready. Email service will be connected in the backend stage.");
  }

  return (
    <div className="auth-page">
      <div className="auth-brand">
        <Link to="/" className="brand-logo">
          <Package size={28} />
          <span>NexBuild</span>
        </Link>

        <div className="brand-message">
          <span className="eyebrow">ACCOUNT RECOVERY</span>
          <h1>Get back to <span>building.</span></h1>
          <p>Recover access to your NexBuild account securely.</p>
        </div>

        <div className="brand-footer">NexBuild · Pakistan</div>
      </div>

      <div className="auth-content">
        <div className="auth-form-wrap">
          <span className="eyebrow">PASSWORD RECOVERY</span>
          <h2>Forgot password?</h2>
          <p className="auth-subtitle">
            Enter your registered email address to request a reset link.
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="field">
              <label>Email address</label>
              <div className="field-input">
                <Mail size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            <button className="auth-submit" type="submit">
              Request Reset Link <Send size={17} />
            </button>
          </form>

          <p className="auth-bottom">
            <Link to="/login">
              <ArrowLeft size={14} style={{ verticalAlign: "middle" }} /> Back to Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
