import { useState, useEffect, useContext } from "react";
import { useAuth } from "../context/AuthContext";
import GeneralContext from "./GeneralContext";

const Positions = () => {
  const { api, portfolioRefreshKey } = useAuth();
  const { openOrderWindow } = useContext(GeneralContext);
  const [allPositions, setAllPositions] = useState([]);

  useEffect(() => {
    api
      .get("/allPositions")
      .then((res) => setAllPositions(res.data || []))
      .catch(() => setAllPositions([]));
  }, [api, portfolioRefreshKey]);

  return (
    <>
      <h3 className="title">Positions ({allPositions.length})</h3>

      <div className="table-responsive-wrap order-table">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg.</th>
              <th>LTP</th>
              <th>P&amp;L</th>
              <th>Chg.</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {allPositions.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: "center", padding: "28px" }}>
                  No open positions. Place an intraday (MIS) order from the
                  Watchlist.
                </td>
              </tr>
            ) : (
              allPositions.map((stock) => {
                const curValue = stock.price * stock.qty;
                const pnl = curValue - stock.avg * stock.qty;
                const isProfit = pnl >= 0;
                const profClass = isProfit ? "profit" : "loss";
                const dayClass = stock.isLoss ? "loss" : "profit";

                return (
                  <tr key={stock._id || stock.name}>
                    <td>{stock.product}</td>
                    <td>{stock.name}</td>
                    <td>{stock.qty}</td>
                    <td>{Number(stock.avg).toFixed(2)}</td>
                    <td>{Number(stock.price).toFixed(2)}</td>
                    <td className={profClass}>
                      {isProfit ? "+" : ""}
                      {pnl.toFixed(2)}
                    </td>
                    <td className={dayClass}>{stock.day}</td>
                    <td>
                      <button
                        type="button"
                        className="sell"
                        onClick={() =>
                          openOrderWindow(
                            stock.name,
                            "SELL",
                            stock.price,
                            stock.product || "MIS"
                          )
                        }
                      >
                        Exit
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Positions;
