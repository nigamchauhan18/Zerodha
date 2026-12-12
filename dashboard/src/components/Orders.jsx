import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ReceiptLong } from "@mui/icons-material";
import { useAuth } from "../context/AuthContext";

const Orders = () => {
  const { api, portfolioRefreshKey } = useAuth();
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .get("/allOrders")
      .then((res) => setOrders(res.data || []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, [api, portfolioRefreshKey]);

  const filtered = orders.filter((order) =>
    filter === "ALL" ? true : order.mode === filter
  );

  if (loading) {
    return <p style={{ color: "var(--text-muted)" }}>Loading orders...</p>;
  }

  if (orders.length === 0) {
    return (
      <div className="no-orders">
        <ReceiptLong style={{ fontSize: "48px", color: "#cbd5e1" }} />
        <p>You haven&apos;t placed any orders yet.</p>
        <Link to="/" className="btn btn-blue">
          Go to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <>
      <h3 className="title">Executed Orders ({filtered.length})</h3>

      <div className="filter-pills">
        {["ALL", "BUY", "SELL"].map((mode) => (
          <button
            key={mode}
            type="button"
            className={`filter-pill ${filter === mode ? "active" : ""}`}
            onClick={() => setFilter(mode)}
          >
            {mode === "ALL" ? "All Orders" : mode}
          </button>
        ))}
      </div>

      <div className="table-responsive-wrap order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Type</th>
              <th>Product</th>
              <th>Qty.</th>
              <th>Price</th>
              <th>Total Value</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((order) => {
              const total = Number(order.qty) * Number(order.price);
              const time = order.createdAt
                ? new Date(order.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "--";
              return (
                <tr key={order._id}>
                  <td>{order.name}</td>
                  <td>
                    <span
                      className={
                        order.mode === "SELL" ? "badge-sell" : "badge-buy"
                      }
                    >
                      {order.mode}
                    </span>
                  </td>
                  <td>{order.product || "CNC"}</td>
                  <td>{order.qty}</td>
                  <td>₹{Number(order.price).toFixed(2)}</td>
                  <td>₹{total.toFixed(2)}</td>
                  <td>{time}</td>
                  <td>
                    <span className="badge-status">
                      {order.status || "EXECUTED"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Orders;
