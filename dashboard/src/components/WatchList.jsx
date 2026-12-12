import { useState, useContext, useEffect } from "react";
import GeneralContext from "./GeneralContext";
import { useAuth } from "../context/AuthContext";
import { Tooltip, Grow } from "@mui/material";
import {
  KeyboardArrowDown,
  KeyboardArrowUp,
  BarChartOutlined,
  DeleteOutlined,
  Add,
} from "@mui/icons-material";
import { watchlist as fallbackWatchlist } from "../data/data";
import { DoughnutChart } from "./DoughnoutChart";

const WatchList = ({ className = "" }) => {
  const { api } = useAuth();
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStock, setSelectedStock] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newSymbol, setNewSymbol] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [addError, setAddError] = useState("");

  const fetchWatchlist = async () => {
    try {
      const res = await api.get("/api/watchlist");
      setItems(
        Array.isArray(res.data) && res.data.length > 0
          ? res.data
          : fallbackWatchlist
      );
    } catch {
      setItems(fallbackWatchlist);
    }
  };

  useEffect(() => {
    fetchWatchlist();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = items.filter((stock) =>
    stock.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  const handleAddStock = async (e) => {
    e.preventDefault();
    setAddError("");
    const symbol = newSymbol.trim().toUpperCase();
    const price = Number(newPrice);
    if (!symbol) return setAddError("Enter a stock symbol (e.g. ZOMATO).");
    if (!Number.isFinite(price) || price <= 0) {
      return setAddError("Enter a valid price.");
    }
    try {
      const res = await api.post("/api/watchlist", {
        name: symbol,
        exchange: "NSE",
        price,
        percent: "+0.85%",
        isDown: false,
      });
      setItems((prev) => [...prev, res.data]);
      setNewSymbol("");
      setNewPrice("");
      setShowAddModal(false);
    } catch (err) {
      setAddError(err.response?.data?.message || "Failed to add stock.");
    }
  };

  const handleRemoveStock = async (stock) => {
    if (!stock._id) {
      setItems((prev) => prev.filter((item) => item.name !== stock.name));
      return;
    }
    try {
      await api.delete(`/api/watchlist/${stock._id}`);
      setItems((prev) => prev.filter((item) => item._id !== stock._id));
    } catch {
      // Ignore error
    }
  };

  const chartData = {
    labels: filtered.slice(0, 6).map((s) => s.name),
    datasets: [
      {
        label: "Price",
        data: filtered.slice(0, 6).map((s) => s.price),
        backgroundColor: [
          "rgba(37, 99, 235, 0.8)",
          "rgba(5, 150, 105, 0.8)",
          "rgba(255, 87, 34, 0.8)",
          "rgba(245, 158, 11, 0.8)",
          "rgba(139, 92, 246, 0.8)",
          "rgba(14, 165, 233, 0.8)",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <aside className={`watchlist-container ${className}`}>
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg: infy, tcs, reliance, sbin..."
          className="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => setSearchTerm("")}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
        <span className="counts">{filtered.length} / 50</span>
      </div>

      <div className="watchlist-toolbar">
        <span>Marketwatch</span>
        <button
          type="button"
          className="watchlist-add-btn"
          onClick={() => setShowAddModal(true)}
        >
          <Add style={{ fontSize: "14px" }} /> Add
        </button>
      </div>

      <ul className="list">
        {filtered.length === 0 ? (
          <li
            style={{
              textAlign: "center",
              color: "var(--text-muted)",
              padding: "28px",
            }}
          >
            No matching instruments found.
          </li>
        ) : (
          filtered.map((stock, index) => (
            <WatchListItem
              stock={stock}
              key={stock._id || stock.name || index}
              onAnalytics={() => setSelectedStock(stock)}
              onRemove={() => handleRemoveStock(stock)}
            />
          ))
        )}
      </ul>

      {filtered.length > 0 && (
        <div className="watchlist-chart-box">
          <span className="watchlist-chart-label">Watchlist Price Mix</span>
          <div style={{ width: "165px", height: "165px" }}>
            <DoughnutChart data={chartData} />
          </div>
        </div>
      )}

      {selectedStock && (
        <div
          className="kite-modal-backdrop"
          onClick={() => setSelectedStock(null)}
        >
          <div className="kite-modal-box" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                background: "var(--brand-blue)",
                color: "#fff",
                padding: "16px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <strong>
                {selectedStock.name} ({selectedStock.exchange || "NSE"})
              </strong>
              <button
                type="button"
                onClick={() => setSelectedStock(null)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#fff",
                  fontSize: "1.1rem",
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            </div>
            <div style={{ padding: "20px" }}>
              <div className="funds-row">
                <span>Last Traded Price</span>
                <strong>₹{Number(selectedStock.price).toFixed(2)}</strong>
              </div>
              <div className="funds-row">
                <span>Day Change</span>
                <strong className={selectedStock.isDown ? "down" : "up"}>
                  {selectedStock.percent}
                </strong>
              </div>
              <div className="funds-row">
                <span>Day High / Low (Est.)</span>
                <strong>
                  ₹{(selectedStock.price * 1.018).toFixed(2)} / ₹
                  {(selectedStock.price * 0.985).toFixed(2)}
                </strong>
              </div>
              <div className="funds-row">
                <span>Volume</span>
                <strong>14,82,310</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAddModal && (
        <div
          className="kite-modal-backdrop"
          onClick={() => setShowAddModal(false)}
        >
          <div className="kite-modal-box" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                background: "var(--brand-blue)",
                color: "#fff",
                padding: "14px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <strong>Add Instrument to Watchlist</strong>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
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
              onSubmit={handleAddStock}
              style={{
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              {addError && <div className="kite-alert-error">{addError}</div>}
              <div className="kite-field">
                <label>Stock Symbol</label>
                <input
                  type="text"
                  placeholder="e.g. ZOMATO, TATAMOTORS"
                  value={newSymbol}
                  onChange={(e) => setNewSymbol(e.target.value)}
                  required
                />
              </div>
              <div className="kite-field">
                <label>Reference Price (₹)</label>
                <input
                  type="number"
                  step="0.05"
                  min="1"
                  placeholder="e.g. 245.50"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  required
                />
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
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-blue">
                  Add Stock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </aside>
  );
};

export default WatchList;

const WatchListItem = ({ stock, onAnalytics, onRemove }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <li
      className={expanded ? "active-row" : ""}
      onClick={() => setExpanded((v) => !v)}
    >
      <div className="item">
        <div className="item-left">
          <p className={`item-symbol ${stock.isDown ? "down" : "up"}`}>
            {stock.name}
          </p>
          <span className="item-exchange">{stock.exchange || "NSE"}</span>
        </div>

        <div className="itemInfo">
          <span className={`delta-pill ${stock.isDown ? "down" : "up"}`}>
            {stock.percent}
            {stock.isDown ? (
              <KeyboardArrowDown style={{ fontSize: "14px" }} />
            ) : (
              <KeyboardArrowUp style={{ fontSize: "14px" }} />
            )}
          </span>
          <span className={`price ${stock.isDown ? "down" : "up"}`}>
            ₹{Number(stock.price).toFixed(2)}
          </span>
        </div>
      </div>

      <WatchListActions
        uid={stock.name}
        price={stock.price}
        onAnalytics={onAnalytics}
        onRemove={onRemove}
      />
    </li>
  );
};

const WatchListActions = ({ uid, price, onAnalytics, onRemove }) => {
  const generalContext = useContext(GeneralContext);

  return (
    <span className="actions" onClick={(e) => e.stopPropagation()}>
      <Tooltip title="Buy (B)" placement="top" arrow TransitionComponent={Grow}>
        <button
          type="button"
          className="buy"
          onClick={() => generalContext.openOrderWindow(uid, "BUY", price)}
        >
          Buy
        </button>
      </Tooltip>
      <Tooltip title="Sell (S)" placement="top" arrow TransitionComponent={Grow}>
        <button
          type="button"
          className="sell"
          onClick={() => generalContext.openOrderWindow(uid, "SELL", price)}
        >
          Sell
        </button>
      </Tooltip>
      <Tooltip
        title="Market Depth / Info"
        placement="top"
        arrow
        TransitionComponent={Grow}
      >
        <button type="button" className="action" onClick={onAnalytics}>
          <BarChartOutlined fontSize="small" />
        </button>
      </Tooltip>
      <Tooltip title="Remove" placement="top" arrow TransitionComponent={Grow}>
        <button type="button" className="action" onClick={onRemove}>
          <DeleteOutlined fontSize="small" />
        </button>
      </Tooltip>
    </span>
  );
};
