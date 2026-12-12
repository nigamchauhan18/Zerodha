import { useState, useContext } from "react";
import GeneralContext from "./GeneralContext";
import { useAuth } from "../context/AuthContext";
import "./BuyActionWindow.css";

const BuyActionWindow = ({
  uid,
  initialMode = "BUY",
  initialPrice = 0,
  initialProduct = "CNC",
}) => {
  const { closeBuyWindow } = useContext(GeneralContext);
  const { api, user, setUser, triggerPortfolioRefresh } = useAuth();

  const [mode, setMode] = useState(initialMode);
  const [product, setProduct] = useState(initialProduct);
  const [orderType, setOrderType] = useState("LIMIT");
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(
    initialPrice > 0 ? Number(initialPrice) : 100
  );
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const qtyNum = Math.max(0, Number(stockQuantity) || 0);
  const priceNum = Math.max(0, Number(stockPrice) || 0);
  const marginRequired = Number((qtyNum * priceNum).toFixed(2));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!Number.isInteger(qtyNum) || qtyNum <= 0) {
      return setError("Enter a valid whole number quantity (at least 1).");
    }
    if (priceNum <= 0) {
      return setError("Enter a valid price greater than 0.");
    }

    try {
      setSubmitting(true);
      const res = await api.post("/newOrder", {
        name: uid,
        qty: qtyNum,
        price: priceNum,
        mode,
        product,
        orderType,
      });

      if (res.data?.funds) {
        setUser((prev) => (prev ? { ...prev, funds: res.data.funds } : prev));
      }
      triggerPortfolioRefresh();
      closeBuyWindow();
    } catch (err) {
      setError(
        err.response?.data?.message || "Order rejected. Please check inputs."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="order-modal-backdrop" onClick={closeBuyWindow}>
      <div
        className={`order-modal ${mode === "SELL" ? "sell-mode" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="order-modal-header">
          <div>
            <h3>
              {mode} {uid} <span>NSE</span>
            </h3>
            <span>Qty: {qtyNum} • ₹{priceNum.toFixed(2)}</span>
          </div>

          <div className="order-mode-switch">
            <button
              type="button"
              className={mode === "BUY" ? "active" : ""}
              onClick={() => {
                setMode("BUY");
                setError("");
              }}
            >
              BUY
            </button>
            <button
              type="button"
              className={mode === "SELL" ? "active" : ""}
              onClick={() => {
                setMode("SELL");
                setError("");
              }}
            >
              SELL
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="order-modal-body">
            {error && (
              <div className="kite-alert-error" style={{ marginBottom: 0 }}>
                {error}
              </div>
            )}

            <div className="order-pills">
              <div className="order-pill-group">
                <button
                  type="button"
                  className={product === "CNC" ? "active" : ""}
                  onClick={() => setProduct("CNC")}
                >
                  Longterm (CNC)
                </button>
                <button
                  type="button"
                  className={product === "MIS" ? "active" : ""}
                  onClick={() => setProduct("MIS")}
                >
                  Intraday (MIS)
                </button>
              </div>

              <div className="order-pill-group">
                <button
                  type="button"
                  className={orderType === "LIMIT" ? "active" : ""}
                  onClick={() => setOrderType("LIMIT")}
                >
                  Limit
                </button>
                <button
                  type="button"
                  className={orderType === "MARKET" ? "active" : ""}
                  onClick={() => setOrderType("MARKET")}
                >
                  Market
                </button>
              </div>
            </div>

            <div className="order-inputs-grid">
              <fieldset>
                <legend>Qty.</legend>
                <input
                  type="number"
                  name="qty"
                  min="1"
                  step="1"
                  value={stockQuantity}
                  onChange={(e) => setStockQuantity(e.target.value)}
                />
              </fieldset>
              <fieldset>
                <legend>Price (₹)</legend>
                <input
                  type="number"
                  name="price"
                  min="0.05"
                  step="0.05"
                  disabled={orderType === "MARKET"}
                  value={stockPrice}
                  onChange={(e) => setStockPrice(e.target.value)}
                />
              </fieldset>
            </div>

            <div className="order-margin-bar">
              <span>
                {mode === "BUY" ? "Margin required" : "Estimated credit"}:{" "}
                <strong>₹{marginRequired.toLocaleString("en-IN")}</strong>
              </span>
              <span>
                Available:{" "}
                <strong>
                  ₹{(user?.funds?.availableMargin ?? 0).toLocaleString("en-IN")}
                </strong>
              </span>
            </div>
          </div>

          <div className="order-modal-footer">
            <button
              type="button"
              className="btn btn-grey"
              onClick={closeBuyWindow}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="order-submit-btn"
              disabled={submitting}
            >
              {submitting ? "Placing..." : mode === "BUY" ? "Buy" : "Sell"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BuyActionWindow;
