import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const FRONTEND_URL =
  import.meta.env.VITE_FRONTEND_URL || "http://localhost:5173";

const Profile = () => {
  const { user, setUser, api, logout } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setName(user?.name || "");
    setPhone(user?.phone || "");
  }, [user]);

  const initials = (user?.name || "ZU")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "Active";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", text: "" });

    if (!name.trim()) {
      return setStatus({ type: "error", text: "Full name cannot be empty." });
    }

    try {
      setSaving(true);
      const res = await api.put("/api/auth/profile", {
        name: name.trim(),
        phone: phone.trim(),
      });
      setUser(res.data.user);
      setStatus({ type: "success", text: "Profile updated successfully." });
    } catch (err) {
      setStatus({
        type: "error",
        text: err.response?.data?.message || "Failed to update profile.",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-hero-card">
        <div className="profile-hero-left">
          <div className="profile-avatar-lg">{initials || "ZU"}</div>
          <div>
            <div className="profile-hero-badges">
              <span className="client-badge">{user?.clientId}</span>
              <span className="badge-status">KYC Verified • Active</span>
            </div>
            <h2>{user?.name || "Trader"}</h2>
            <p>{user?.email}</p>
          </div>
        </div>

        <div className="profile-hero-actions">
          <Link to="/" className="btn btn-grey">
            ← Dashboard
          </Link>
          <button
            type="button"
            className="btn"
            style={{ background: "var(--loss-red)" }}
            onClick={logout}
          >
            Logout
          </button>
        </div>
      </div>

      <div className="profile-grid">
        <div className="section-card">
          <h3 className="section-card-title">Personal Information</h3>

          {status.text && (
            <div
              className={
                status.type === "error"
                  ? "kite-alert-error"
                  : "kite-alert-success"
              }
            >
              {status.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="kite-auth-form">
            <div className="kite-field">
              <label>Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (status.text) setStatus({ type: "", text: "" });
                }}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="kite-field">
              <label>Email Address</label>
              <input type="email" value={user?.email || ""} disabled />
            </div>

            <div className="kite-field">
              <label>Mobile Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (status.text) setStatus({ type: "", text: "" });
                }}
                placeholder="+91 98765 43210"
              />
            </div>

            <div className="profile-form-actions">
              <button
                type="submit"
                className="btn btn-blue"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>

        <div className="profile-side-col">
          <div className="section-card">
            <h3 className="section-card-title">Account &amp; Trading Details</h3>
            <div className="metric-list">
              <div className="metric-row">
                <span>Client ID</span>
                <strong>{user?.clientId}</strong>
              </div>
              <div className="metric-row">
                <span>Segments Enabled</span>
                <strong>NSE EQ, BSE EQ, MIS</strong>
              </div>
              <div className="metric-row">
                <span>Account Type</span>
                <strong>Individual</strong>
              </div>
              <div className="metric-row">
                <span>Member Since</span>
                <strong>{joinedDate}</strong>
              </div>
            </div>
          </div>

          <div className="section-card">
            <h3 className="section-card-title">
              <span>Margin Snapshot</span>
              <Link
                to="/funds"
                style={{
                  fontSize: "0.8rem",
                  color: "var(--brand-blue)",
                  textDecoration: "none",
                }}
              >
                Manage Funds →
              </Link>
            </h3>
            <div className="metric-list">
              <div className="metric-row">
                <span>Available Margin</span>
                <strong style={{ color: "var(--brand-blue)" }}>
                  ₹{(user?.funds?.availableMargin ?? 0).toLocaleString("en-IN")}
                </strong>
              </div>
              <div className="metric-row">
                <span>Used Margin</span>
                <strong>
                  ₹{(user?.funds?.usedMargin ?? 0).toLocaleString("en-IN")}
                </strong>
              </div>
              <div className="metric-row">
                <span>Opening Balance</span>
                <strong>
                  ₹{(user?.funds?.openingBalance ?? 0).toLocaleString("en-IN")}
                </strong>
              </div>
            </div>
            <div style={{ marginTop: "14px" }}>
              <a
                href={FRONTEND_URL}
                className="btn btn-grey"
                style={{ width: "100%" }}
              >
                Visit Zerodha Website ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
