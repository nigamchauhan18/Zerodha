import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Funds = () => {
  const { api, user, setUser } = useAuth();
  const [modalMode, setModalMode] = useState(null); // "add" | "withdraw" | null
  const [amount, setAmount] = useState("5000");
  const [feedback, setFeedback] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  const funds = user?.funds || {
    availableMargin: 0,
    usedMargin: 0,
    openingBalance: 0,
    payin: 0,
  };

  const totalPool = Number(funds.availableMargin) + Number(funds.usedMargin);
  const usedPct =
    totalPool > 0
      ? Math.min(100, Math.round((Number(funds.usedMargin) / totalPool) * 100))
      : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ type: "", text: "" });
    const numeric = Number(amount);
    if (!Number.isFinite(numeric) || numeric <= 0) {
      return setFeedback({
        type: "error",
        text: "Enter a valid positive amount.",
      });
    }

    try {
      setSubmitting(true);
      const endpoint =
        modalMode === "add" ? "/api/funds/add" : "/api/funds/withdraw";
      const res = await api.post(endpoint, { amount: numeric });
      setUser((prev) => (prev ? { ...prev, funds: res.data.funds } : prev));
      setFeedback({ type: "success", text: res.data.message });
      setModalMode(null);
    } catch (err) {
      setFeedback({
        type: "error",
        text: err.response?.data?.message || "Fund request failed.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <h3 className="title">Funds &amp; Margin</h3>

      <div className="funds-topbar">
        <p>Instant, zero-cost fund transfers with UPI</p>
        <div className="funds-actions">
          <button
            type="button"
            className="btn btn-green"
            onClick={() => {
              setModalMode("add");
              setFeedback({ type: "", text: "" });
            }}
          >
            + Add funds
          </button>
          <button
            type="button"
            className="btn btn-blue"
            onClick={() => {
              setModalMode("withdraw");
              setFeedback({ type: "", text: "" });
            }}
          >
            Withdraw
          </button>
        </div>
      </div>

      {feedback.text && !modalMode && (
        <div
          className={
            feedback.type === "error"
              ? "kite-alert-error"
              : "kite-alert-success"
          }
        >
          {feedback.text}
        </div>
      )}

      <div className="funds-grid">
        <div className="funds-table-card">
          <h3 className="section-card-title">
            <span>Equity Segment</span>
            <span className="client-badge">{usedPct}% used</span>
          </h3>

          <div className="utilization-bar-track">
            <div
              className="utilization-bar-fill"
              style={{ width: `${usedPct}%` }}
            />
          </div>

          <div className="funds-row">
            <span>Available margin</span>
            <span className="imp colored">
              ₹
              {Number(funds.availableMargin).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
              })}
            </span>
          </div>
          <div className="funds-row">
            <span>Used margin</span>
            <span className="imp">
              ₹
              {Number(funds.usedMargin).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
              })}
            </span>
          </div>
          <div className="funds-row">
            <span>Available cash</span>
            <span className="imp">
              ₹
              {Number(funds.availableMargin).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
              })}
            </span>
          </div>

          <hr
            style={{
              border: "none",
              borderTop: "1px solid var(--border)",
              margin: "12px 0",
            }}
          />

          <div className="funds-row">
            <span>Opening balance</span>
            <span>
              ₹
              {Number(funds.openingBalance).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
              })}
            </span>
          </div>
          <div className="funds-row">
            <span>Payin</span>
            <span>
              ₹
              {Number(funds.payin).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
              })}
            </span>
          </div>
          <div className="funds-row">
            <span>SPAN</span>
            <span>₹0.00</span>
          </div>
          <div className="funds-row">
            <span>Delivery margin</span>
            <span>₹0.00</span>
          </div>
          <div className="funds-row">
            <span>Exposure</span>
            <span>₹0.00</span>
          </div>
          <div className="funds-row">
            <span>Options premium</span>
            <span>₹0.00</span>
          </div>

          <hr
            style={{
              border: "none",
              borderTop: "1px solid var(--border)",
              margin: "12px 0",
            }}
          />

          <div className="funds-row">
            <span>Collateral (Liquid funds)</span>
            <span>₹0.00</span>
          </div>
          <div className="funds-row">
            <span>Collateral (Equity)</span>
            <span>₹0.00</span>
          </div>
          <div className="funds-row">
            <span>Total Collateral</span>
            <span>₹0.00</span>
          </div>
        </div>

        <div
          className="funds-table-card"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: "14px",
          }}
        >
          <span className="client-badge">Commodity Segment</span>
          <p style={{ color: "var(--text-muted)", margin: 0, maxWidth: "280px" }}>
            Trade gold, silver, crude oil, and natural gas futures on MCX with
            a single unified margin.
          </p>
          <button
            type="button"
            className="btn btn-blue"
            onClick={() =>
              setFeedback({
                type: "success",
                text: "Commodity segment activation request submitted!",
              })
            }
          >
            Activate Commodity Segment
          </button>
        </div>
      </div>

      {modalMode && (
        <div
          className="kite-modal-backdrop"
          onClick={() => setModalMode(null)}
        >
          <div className="kite-modal-box" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                background:
                  modalMode === "add"
                    ? "var(--profit-green)"
                    : "var(--brand-blue)",
                color: "#fff",
                padding: "14px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <strong>
                {modalMode === "add"
                  ? "Add Funds via UPI"
                  : "Withdraw Funds to Bank"}
              </strong>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              style={{
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              {feedback.text && (
                <div className="kite-alert-error" style={{ marginBottom: 0 }}>
                  {feedback.text}
                </div>
              )}

              <div className="kite-field">
                <label>Amount (₹)</label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {["1000", "5000", "25000", "50000"].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className="filter-pill"
                    onClick={() => setAmount(preset)}
                  >
                    +₹{Number(preset).toLocaleString("en-IN")}
                  </button>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px",
                }}
              >
                <button
                  type="button"
                  className="btn btn-grey"
                  onClick={() => setModalMode(null)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`btn ${
                    modalMode === "add" ? "btn-green" : "btn-blue"
                  }`}
                  disabled={submitting}
                >
                  {submitting
                    ? "Processing..."
                    : modalMode === "add"
                    ? "Confirm Add Funds"
                    : "Confirm Withdraw"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Funds;
