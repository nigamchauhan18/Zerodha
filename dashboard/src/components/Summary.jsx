import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import {
  AccountBalanceWallet,
  PieChartOutlined,
  ShowChart,
  ReceiptLong,
} from "@mui/icons-material";
import { useAuth } from "../context/AuthContext";
import GeneralContext from "./GeneralContext";

const formatCompact = (num) => {
  const value = Number(num) || 0;
  if (Math.abs(value) >= 100000) return `${(value / 100000).toFixed(2)}L`;
  if (Math.abs(value) >= 1000) return `${(value / 1000).toFixed(2)}k`;
  return value.toFixed(2);
};

const Summary = () => {
  const { api, user, portfolioRefreshKey } = useAuth();
  const { openOrderWindow } = useContext(GeneralContext);
  const [holdings, setHoldings] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api
      .get("/allHoldings")
      .then((res) => setHoldings(res.data || []))
      .catch(() => setHoldings([]));
    api
      .get("/allOrders")
      .then((res) => setOrders(res.data || []))
      .catch(() => setOrders([]));
  }, [api, portfolioRefreshKey]);

  const totalInvestment = holdings.reduce(
    (sum, item) => sum + item.avg * item.qty,
    0
  );
  const currentValue = holdings.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const pnl = currentValue - totalInvestment;
  const pnlPercent =
    totalInvestment > 0 ? ((pnl / totalInvestment) * 100).toFixed(2) : "0.00";

  const availableMargin = user?.funds?.availableMargin ?? 0;
  const usedMargin = user?.funds?.usedMargin ?? 0;
  const openingBalance = user?.funds?.openingBalance ?? 0;
  const totalPool = availableMargin + usedMargin;
  const utilizedPct =
    totalPool > 0 ? Math.min(100, Math.round((usedMargin / totalPool) * 100)) : 0;

  return (
    <>
      <div className="summary-hero-banner">
        <div>
          <span className="market-status-pill">
            <span className="market-dot" /> NSE / BSE Terminal Active
          </span>
          <h2>Welcome back, {user?.name || "Trader"}</h2>
          <p>
            Client ID: <strong>{user?.clientId}</strong> • Paper Trading
            Portfolio Overview
          </p>
        </div>

        <div className="summary-hero-actions">
          <Link to="/funds" className="hero-btn-light">
            + Add Funds
          </Link>
          <Link to="/holdings" className="hero-btn-ghost">
            View Holdings
          </Link>
        </div>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-label">
            <span>Available Margin</span>
            <AccountBalanceWallet
              fontSize="small"
              style={{ color: "var(--brand-blue)" }}
            />
          </div>
          <div className="kpi-value">₹{formatCompact(availableMargin)}</div>
          <div className="kpi-sub">
            Opening: ₹{openingBalance.toLocaleString("en-IN")}
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">
            <span>Margins Used</span>
            <ShowChart
              fontSize="small"
              style={{ color: "var(--accent-orange)" }}
            />
          </div>
          <div className="kpi-value">₹{formatCompact(usedMargin)}</div>
          <div className="kpi-sub">{utilizedPct}% of total margin pool</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">
            <span>Current Value</span>
            <PieChartOutlined
              fontSize="small"
              style={{ color: "var(--profit-green)" }}
            />
          </div>
          <div className="kpi-value">₹{formatCompact(currentValue)}</div>
          <div className="kpi-sub">
            Invested: ₹{formatCompact(totalInvestment)} ({holdings.length} stocks)
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">
            <span>Overall P&amp;L</span>
            <ReceiptLong
              fontSize="small"
              style={{
                color: pnl >= 0 ? "var(--profit-green)" : "var(--loss-red)",
              }}
            />
          </div>
          <div className={`kpi-value ${pnl >= 0 ? "up" : "down"}`}>
            {pnl >= 0 ? "+" : "-"}₹{formatCompact(Math.abs(pnl))}
          </div>
          <div className="kpi-sub">
            Return: {pnl >= 0 ? "+" : ""}
            {pnlPercent}% • {orders.length} orders
          </div>
        </div>
      </div>

      <div className="summary-two-col">
        <div className="section-card">
          <h3 className="section-card-title">
            <span className="section-card-title-left">
              <AccountBalanceWallet
                fontSize="small"
                style={{ color: "var(--brand-blue)" }}
              />
              Equity &amp; Margin Utilization
            </span>
            <Link
              to="/funds"
              style={{
                fontSize: "0.8rem",
                color: "var(--brand-blue)",
                textDecoration: "none",
              }}
            >
              Manage →
            </Link>
          </h3>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "0.82rem",
              color: "var(--text-muted)",
            }}
          >
            <span>Margin used ({utilizedPct}%)</span>
            <span>
              ₹{usedMargin.toLocaleString("en-IN")} / ₹
              {totalPool.toLocaleString("en-IN")}
            </span>
          </div>
          <div className="utilization-bar-track">
            <div
              className="utilization-bar-fill"
              style={{ width: `${utilizedPct}%` }}
            />
          </div>

          <div className="metric-list">
            <div className="metric-row">
              <span>Available cash</span>
              <strong>₹{availableMargin.toLocaleString("en-IN")}</strong>
            </div>
            <div className="metric-row">
              <span>Payin today</span>
              <strong>
                ₹{(user?.funds?.payin ?? 0).toLocaleString("en-IN")}
              </strong>
            </div>
            <div className="metric-row">
              <span>Opening balance</span>
              <strong>₹{openingBalance.toLocaleString("en-IN")}</strong>
            </div>
          </div>
        </div>

        <div className="section-card">
          <h3 className="section-card-title">
            <span className="section-card-title-left">
              <PieChartOutlined
                fontSize="small"
                style={{ color: "var(--profit-green)" }}
              />
              Top Holdings Snapshot
            </span>
            <Link
              to="/holdings"
              style={{
                fontSize: "0.8rem",
                color: "var(--brand-blue)",
                textDecoration: "none",
              }}
            >
              View all →
            </Link>
          </h3>

          {holdings.length === 0 ? (
            <p style={{ color: "var(--text-muted)", fontSize: "0.86rem" }}>
              No holdings yet. Buy any stock from your watchlist to get started.
            </p>
          ) : (
            <div className="metric-list">
              {holdings.slice(0, 4).map((stock) => {
                const diff = (stock.price - stock.avg) * stock.qty;
                return (
                  <div
                    className="metric-row"
                    key={stock._id || stock.name}
                    style={{ alignItems: "center" }}
                  >
                    <span>
                      <strong style={{ color: "var(--text-primary)" }}>
                        {stock.name}
                      </strong>{" "}
                      × {stock.qty}
                    </span>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <span className={diff >= 0 ? "up" : "down"}>
                        {diff >= 0 ? "+" : ""}₹{diff.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        className="buy"
                        style={{ padding: "4px 9px", fontSize: "0.7rem" }}
                        onClick={() =>
                          openOrderWindow(stock.name, "BUY", stock.price, "CNC")
                        }
                      >
                        Buy
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Summary;
