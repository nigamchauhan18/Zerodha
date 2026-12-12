import { useState, useEffect, useContext } from "react";
import { useAuth } from "../context/AuthContext";
import GeneralContext from "./GeneralContext";
import { VerticalGraph } from "./VerticalGraph";

const Holdings = () => {
  const { api, portfolioRefreshKey } = useAuth();
  const { openOrderWindow } = useContext(GeneralContext);
  const [allHoldings, setAllHoldings] = useState([]);

  useEffect(() => {
    api
      .get("/allHoldings")
      .then((res) => setAllHoldings(res.data || []))
      .catch(() => setAllHoldings([]));
  }, [api, portfolioRefreshKey]);

  const totalInvestment = allHoldings.reduce(
    (sum, s) => sum + s.avg * s.qty,
    0
  );
  const currentValue = allHoldings.reduce(
    (sum, s) => sum + s.price * s.qty,
    0
  );
  const totalPnL = currentValue - totalInvestment;
  const pnlPct =
    totalInvestment > 0
      ? ((totalPnL / totalInvestment) * 100).toFixed(2)
      : "0.00";

  const data = {
    labels: allHoldings.map((stock) => stock.name),
    datasets: [
      {
        label: "Current Price (₹)",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(56, 126, 209, 0.7)",
        borderRadius: 4,
      },
    ],
  };

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="table-responsive-wrap order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&amp;L</th>
              <th>Net chg.</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {allHoldings.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: "center", padding: "28px" }}>
                  No holdings yet. Buy a stock from the Watchlist to get
                  started.
                </td>
              </tr>
            ) : (
              allHoldings.map((stock) => {
                const curValue = stock.price * stock.qty;
                const pnl = curValue - stock.avg * stock.qty;
                const isProfit = pnl >= 0;
                const profClass = isProfit ? "profit" : "loss";

                return (
                  <tr key={stock._id || stock.name}>
                    <td>{stock.name}</td>
                    <td>{stock.qty}</td>
                    <td>{Number(stock.avg).toFixed(2)}</td>
                    <td>{Number(stock.price).toFixed(2)}</td>
                    <td>{curValue.toFixed(2)}</td>
                    <td className={profClass}>
                      {isProfit ? "+" : ""}
                      {pnl.toFixed(2)}
                    </td>
                    <td className={profClass}>{stock.net}</td>
                    <td>
                      <div style={{ display: "inline-flex", gap: "6px" }}>
                        <button
                          type="button"
                          className="buy"
                          onClick={() =>
                            openOrderWindow(stock.name, "BUY", stock.price, "CNC")
                          }
                        >
                          Buy
                        </button>
                        <button
                          type="button"
                          className="sell"
                          onClick={() =>
                            openOrderWindow(
                              stock.name,
                              "SELL",
                              stock.price,
                              "CNC"
                            )
                          }
                        >
                          Sell
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="stats-row">
        <div className="stat-box">
          <h5>
            ₹{totalInvestment.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
          </h5>
          <p>Total investment</p>
        </div>
        <div className="stat-box">
          <h5>
            ₹{currentValue.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
          </h5>
          <p>Current value</p>
        </div>
        <div className="stat-box">
          <h5 className={totalPnL >= 0 ? "up" : "down"}>
            {totalPnL >= 0 ? "+" : "-"}₹
            {Math.abs(totalPnL).toLocaleString("en-IN", {
              maximumFractionDigits: 2,
            })}{" "}
            ({totalPnL >= 0 ? "+" : ""}
            {pnlPct}%)
          </h5>
          <p>Total P&amp;L</p>
        </div>
      </div>

      {allHoldings.length > 0 && (
        <div className="section-card">
          <VerticalGraph data={data} />
        </div>
      )}
    </>
  );
};

export default Holdings;
