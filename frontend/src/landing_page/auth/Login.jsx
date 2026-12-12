import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const { user, login, getDashboardUrl, logout } = useAuth();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!identifier.trim() || !password) {
      return setError("Please enter your Email / Client ID and password.");
    }

    try {
      setSubmitting(true);
      await login({ identifier: identifier.trim(), password });
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid credentials. Please try again."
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
            <div className="col-12 col-md-7 col-lg-5">
              <div className="zd-auth-card text-center">
                <span className="zd-feature-badge mb-3">
                  Signed in as {user.clientId}
                </span>
                <h2 className="h4 fw-bold mb-2">Welcome back, {user.name}</h2>
                <p className="text-muted small mb-4">{user.email}</p>
                <div className="d-flex flex-column gap-2">
                  <a href={getDashboardUrl()} className="zd-btn-primary py-2">
                    Launch Kite Dashboard{" "}
                    <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                  <button
                    type="button"
                    onClick={logout}
                    className="zd-btn-outline py-2"
                  >
                    Logout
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
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-5">
            <div className="zd-auth-card">
              <div className="text-center mb-4">
                <img
                  src="media/images/logo.svg"
                  alt="Zerodha"
                  style={{ height: "22px" }}
                  className="mb-3"
                />
                <h1 className="h4 fw-bold mb-1">Login to Kite</h1>
                <p className="text-muted small mb-0">
                  Access your holdings, watchlist, and live orders
                </p>
              </div>

              {error && (
                <div className="alert alert-danger py-2 small" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label className="form-label fw-medium small">
                    Email or Client ID
                  </label>
                  <input
                    type="text"
                    className="form-control zd-auth-input"
                    placeholder="you@example.com or ZD1234"
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value);
                      if (error) setError("");
                    }}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-medium small">Password</label>
                  <div className="input-group">
                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control zd-auth-input"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (error) setError("");
                      }}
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

                <button
                  type="submit"
                  className="zd-btn-primary w-100 py-2"
                  disabled={submitting}
                >
                  {submitting ? "Signing in..." : "Login"}
                </button>
              </form>

              <p className="text-center text-muted small mt-4 mb-0">
                Don&apos;t have an account?{" "}
                <Link to="/signup" className="fw-semibold text-decoration-none">
                  Sign up now
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
