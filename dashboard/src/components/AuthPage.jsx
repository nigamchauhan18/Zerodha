import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const FRONTEND_URL =
  import.meta.env.VITE_FRONTEND_URL || "http://localhost:5173";

const AuthPage = () => {
  const { login, signup } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    name: "",
    identifier: "",
    email: "",
    phone: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setSubmitting(true);
      if (mode === "login") {
        if (!form.identifier.trim() || !form.password) {
          setSubmitting(false);
          return setError("Enter your Email / Client ID and password.");
        }
        await login({
          identifier: form.identifier.trim(),
          password: form.password,
        });
      } else {
        if (!form.name.trim() || !form.email.trim() || form.password.length < 6) {
          setSubmitting(false);
          return setError(
            "Provide full name, valid email, and a password of at least 6 characters."
          );
        }
        await signup({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          password: form.password,
        });
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Authentication failed. Check your details and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="kite-auth-screen">
      <div className="kite-auth-card">
        <div className="kite-auth-header">
          <img src="/logo.png" alt="Kite Logo" className="kite-auth-logo" />
          <h1>{mode === "login" ? "Login to Kite" : "Open Kite Account"}</h1>
          <p>
            {mode === "login"
              ? "Sign in with your Zerodha Email or Client ID"
              : "Create your account with ₹1,00,000 paper trading margin"}
          </p>
        </div>

        <div className="kite-auth-tabs">
          <button
            type="button"
            className={mode === "login" ? "active" : ""}
            onClick={() => {
              setMode("login");
              setError("");
            }}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === "signup" ? "active" : ""}
            onClick={() => {
              setMode("signup");
              setError("");
            }}
          >
            Create Account
          </button>
        </div>

        {error && <div className="kite-alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="kite-auth-form">
          {mode === "signup" && (
            <div className="kite-field">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="e.g. Aarav Sharma"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          {mode === "login" ? (
            <div className="kite-field">
              <label>Email or Client ID</label>
              <input
                type="text"
                name="identifier"
                placeholder="you@example.com or ZD1234"
                value={form.identifier}
                onChange={handleChange}
                required
              />
            </div>
          ) : (
            <>
              <div className="kite-field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="kite-field">
                <label>Mobile Number (Optional)</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          <div className="kite-field">
            <label>Password</label>
            <div className="kite-password-wrap">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder={
                  mode === "login" ? "Enter password" : "Min. 6 characters"
                }
                value={form.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="kite-password-toggle"
                onClick={() => setShowPassword((s) => !s)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="kite-submit-btn"
            disabled={submitting}
          >
            {submitting
              ? "Please wait..."
              : mode === "login"
              ? "Login to Terminal"
              : "Create Account & Enter Kite"}
          </button>
        </form>

        <div className="kite-auth-footer">
          <a href={FRONTEND_URL}>← Back to Zerodha Home</a>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
