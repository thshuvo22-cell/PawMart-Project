import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { sendPasswordResetEmail } from "firebase/auth";
import auth from "../firebase/firebase.config";
import "./ForgetPass.css";

const ForgetPass = () => {
  const { email: routeEmail } = useParams();
  const [email, setEmail] = useState(routeEmail || "");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const cleanEmail = email.trim();

    if (!cleanEmail) {
      setStatus("error");
      setMessage("Please enter the email address connected to your account.");
      return;
    }

    setIsSubmitting(true);
    setStatus("idle");
    setMessage("");

    try {
      await sendPasswordResetEmail(auth, cleanEmail);
      setStatus("success");
      setMessage("Password reset instructions have been sent. Check your inbox.");
      // Keep the original project's Gmail shortcut after a successful reset request.
      window.open("https://mail.google.com/mail/u/0/#inbox", "_blank", "noopener,noreferrer");
    } catch (error) {
      console.error("Password reset error:", error);
      setStatus("error");
      setMessage(
        error?.code === "auth/user-not-found"
          ? "No account was found with this email address."
          : error?.code === "auth/invalid-email"
            ? "Please enter a valid email address."
            : "We couldn't send the reset email. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="paw-auth-page paw-forget-page">
      <div className="paw-auth-orb paw-auth-orb-one" aria-hidden="true" />
      <div className="paw-auth-orb paw-auth-orb-two" aria-hidden="true" />

      <section className="paw-forget-shell">
        <div className="paw-forget-story">
          <span className="paw-auth-eyebrow"><span className="paw-auth-eyebrow-dot" /> PAWMART ACCOUNT CARE</span>
          <div className="paw-forget-illustration" aria-hidden="true">
            <span className="paw-forget-paw">🐾</span>
            <span className="paw-forget-lock">⌑</span>
          </div>
          <h1>Let’s get you<br /><span>back in.</span></h1>
          <p>Your pet-care journey is still here. Reset your password securely and get back to the things that matter.</p>
          <div className="paw-forget-trust"><span>✦</span> Secure password reset powered by Firebase</div>
        </div>

        <div className="paw-forget-card">
          <div className="paw-auth-card-icon" aria-hidden="true">✉</div>
          <span className="paw-auth-card-kicker">ACCOUNT RECOVERY</span>
          <h2>Forgot your password?</h2>
          <p className="paw-auth-card-copy">Enter the email address associated with your PawMart account. We’ll send you a reset link.</p>

          <form onSubmit={handleSubmit} className="paw-auth-form">
            <label htmlFor="reset-email">Email address</label>
            <div className="paw-auth-input-wrap">
              <span aria-hidden="true">@</span>
              <input
                id="reset-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            {message && (
              <div className={`paw-auth-feedback ${status}`} role="status" aria-live="polite">
                <span aria-hidden="true">{status === "success" ? "✓" : "!"}</span>
                {message}
              </div>
            )}

            <button className="paw-auth-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending reset link…" : "Send reset link"}
              <span aria-hidden="true">→</span>
            </button>
          </form>

          <div className="paw-forget-back">
            Remembered your password? <Link to="/login">Back to login</Link>
          </div>
          <div className="paw-auth-safe-note"><span>◆</span> Your account details stay protected.</div>
        </div>
      </section>
    </main>
  );
};

export default ForgetPass;
