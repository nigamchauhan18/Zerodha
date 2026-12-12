import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Signup = () => {
  const { user, signup, getDashboardUrl, logout } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.name.trim()) {
      return setError("Please enter your full name.");
    }
    if (!formData.email.trim()) {
      return setError("Please enter a valid email address.");
    }
    if (formData.password.length < 6) {
      return setError("Password must be at least 6 characters.");
    }
    if (formData.password !== formData.confirmPassword) {
      return setError("Passwords do not match.");
    }

    try {
      setSubmitting(true);
      await signup({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        password: formData.password,
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not complete registration. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (user) {
    return (
      <div className="zd-auth-wrapper">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6">
              <div className="zd-auth-card text-center">
                <span className="zd-feature-badge mb-3">
                  Account Active • {user.clientId}
                </span>
                <h2 className="fw-bold mb-2">Welcome, {user.name}!</h2>
                <p className="text-muted mb-4">
                  Your trading account is ready with ₹
                  {(user.funds?.availableMargin ?? 100000).toLocaleString(
                    "en-IN"
                  )}{" "}
                  available margin and starter holdings.
                </p>
                <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                  <a
                    href={getDashboardUrl()}
                    className="zd-btn-primary py-2 px-4"
                  >
                    Open Kite Dashboard <i className="fa-solid fa-arrow-right"></i>
                  </a>
                  <button
                    type="button"
                    onClick={logout}
                    className="zd-btn-outline py-2 px-4"
                  >
                    Sign out
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="zd-auth-wrapper">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-12 col-lg-6 text-center text-lg-start">
            <span className="zd-feature-badge mb-3">
              Zero brokerage on equity delivery
            </span>
            <h1 className="fw-bold mb-3" style={{ fontSize: "clamp(1.75rem, 3vw, 2.4rem)" }}>
              Open a free demat &amp; trading account online
            </h1>
            <p className="text-muted fs-6 mb-4">
              Start investing in stocks, derivatives, mutual funds, ETFs, and
              bonds with transparent pricing and modern tools.
            </p>
            <img
              src="media/images/signup.png"
              alt="Zerodha Kite Preview"
              className="img-fluid d-none d-md-inline-block"
              style={{ maxHeight: "340px" }}
            />
          </div>

          <div className="col-12 col-lg-6">
            <div className="zd-auth-card">
              <h2 className="h4 fw-bold mb-1">Create your Zerodha account</h2>
              <p className="text-muted small mb-4">
                Already have an account?{" "}
                <Link to="/login" className="fw-semibold text-decoration-none">
                  Log in to Kite
                </Link>
              </p>

              {error && (
                <div className="alert alert-danger py-2 small" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label className="form-label fw-medium small">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control zd-auth-input"
                    placeholder="e.g. Aarav Sharma"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-medium small">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="form-control zd-auth-input"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-medium small">
                    Mobile Number <span className="text-muted">(Optional)</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    className="form-control zd-auth-input"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="row g-3 mb-4">
                  <div className="col-12 col-sm-6">
                    <label className="form-label fw-medium small">Password</label>
                    <div className="input-group">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        className="form-control zd-auth-input"
                        placeholder="Min. 6 characters"
                        value={formData.password}
                        onChange={handleChange}
                        required
                      />
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label="Toggle password visibility"
                      >
                        <i
                          className={`fa-regular ${
                            showPassword ? "fa-eye-slash" : "fa-eye"
                          }`}
                        ></i>
                      </button>
                    </div>
                  </div>
                  <div className="col-12 col-sm-6">
                    <label className="form-label fw-medium small">
                      Confirm Password
                    </label>
                    <input
                      type={showPassword ? "text" : "password"}
                      name="confirmPassword"
                      className="form-control zd-auth-input"
                      placeholder="Repeat password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="zd-btn-primary w-100 py-2"
                  disabled={submitting}
                >
                  {submitting ? "Creating account..." : "Create Account"}
                </button>
              </form>

              <p className="text-muted mt-3 mb-0" style={{ fontSize: "0.78rem" }}>
                By proceeding, you agree to Zerodha&apos;s terms &amp; privacy
                policy. Every new account receives ₹1,00,000 paper trading
                margin.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
