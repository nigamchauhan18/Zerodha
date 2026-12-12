import { useState } from "react";

const Brojkerage = () => {
  const [buyPrice, setBuyPrice] = useState(1000);
  const [sellPrice, setSellPrice] = useState(1050);
  const [qty, setQty] = useState(10);
  const [segment, setSegment] = useState("delivery");

  const turnover = (Number(buyPrice) + Number(sellPrice)) * Number(qty);
  const brokerage =
    segment === "delivery"
      ? 0
      : Math.min(40, Number((turnover * 0.0003).toFixed(2)));
  const stt =
    segment === "delivery"
      ? Number((turnover * 0.001).toFixed(2))
      : Number((Number(sellPrice) * Number(qty) * 0.00025).toFixed(2));
  const exchangeTxn = Number((turnover * 0.0000325).toFixed(2));
  const gst = Number(((brokerage + exchangeTxn) * 0.18).toFixed(2));
  const totalCharges = Number((brokerage + stt + exchangeTxn + gst).toFixed(2));
  const netPnL = Number(
    ((Number(sellPrice) - Number(buyPrice)) * Number(qty) - totalCharges).toFixed(
      2
    )
  );

  return (
    <div className="container border-top py-5">
      <div className="row g-4">
        <div className="col-12 col-lg-7">
          <h5 className="text-primary pb-3 fw-semibold">
            Brokerage Calculator
          </h5>

          <div className="p-3 p-md-4 border rounded-3 bg-light mb-4">
            <div className="d-flex flex-wrap gap-2 mb-3">
              <button
                type="button"
                className={`btn btn-sm ${
                  segment === "delivery" ? "btn-primary" : "btn-outline-secondary"
                }`}
                onClick={() => setSegment("delivery")}
              >
                Equity Delivery (₹0)
              </button>
              <button
                type="button"
                className={`btn btn-sm ${
                  segment === "intraday" ? "btn-primary" : "btn-outline-secondary"
                }`}
                onClick={() => setSegment("intraday")}
              >
                Equity Intraday (₹20)
              </button>
            </div>
            <div className="row g-3">
              <div className="col-12 col-sm-4">
                <label className="form-label small text-muted">Buy Price (₹)</label>
                <input
                  type="number"
                  className="form-control"
                  value={buyPrice}
                  onChange={(e) => setBuyPrice(Math.max(0, Number(e.target.value)))}
                />
              </div>
              <div className="col-12 col-sm-4">
                <label className="form-label small text-muted">Sell Price (₹)</label>
                <input
                  type="number"
                  className="form-control"
                  value={sellPrice}
                  onChange={(e) => setSellPrice(Math.max(0, Number(e.target.value)))}
                />
              </div>
              <div className="col-12 col-sm-4">
                <label className="form-label small text-muted">Quantity</label>
                <input
                  type="number"
                  className="form-control"
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
                />
              </div>
            </div>
            <div className="row g-2 mt-3 pt-3 border-top text-center text-sm-start">
              <div className="col-6 col-sm-3">
                <div className="small text-muted">Brokerage</div>
                <div className="fw-semibold">₹{brokerage}</div>
              </div>
              <div className="col-6 col-sm-3">
                <div className="small text-muted">Taxes &amp; Charges</div>
                <div className="fw-semibold">₹{totalCharges}</div>
              </div>
              <div className="col-6 col-sm-3">
                <div className="small text-muted">Turnover</div>
                <div className="fw-semibold">₹{turnover.toLocaleString("en-IN")}</div>
              </div>
              <div className="col-6 col-sm-3">
                <div className="small text-muted">Net P&amp;L</div>
                <div
                  className={`fw-bold ${
                    netPnL >= 0 ? "text-success" : "text-danger"
                  }`}
                >
                  ₹{netPnL.toLocaleString("en-IN")}
                </div>
              </div>
            </div>
          </div>

          <ul
            className="text-muted ps-3"
            style={{ fontSize: "14px", display: "flex", flexDirection: "column", gap: "10px" }}
          >
            <li>
              Call &amp; Trade and RMS auto-squareoff: Additional charges of ₹50
              + GST per order.
            </li>
            <li>Digital contract notes will be sent via e-mail.</li>
            <li>
              Physical copies of contract notes, if required, shall be charged
              ₹20 per contract note. Courier charges apply.
            </li>
            <li>
              For NRI account (non-PIS), 0.5% or ₹100 per executed order for
              equity (whichever is lower).
            </li>
            <li>
              For NRI account (PIS), 0.5% or ₹200 per executed order for equity
              (whichever is lower).
            </li>
            <li>
              If the account is in debit balance, any order placed will be
              charged ₹40 per executed order instead of ₹20 per executed order.
            </li>
          </ul>
        </div>

        <div className="col-12 col-lg-5">
          <h5 className="text-primary pb-3 fw-semibold">List of charges</h5>
          <div className="border rounded-3 overflow-hidden">
            <table className="table table-sm mb-0 small">
              <tbody>
                <tr>
                  <td className="p-3 text-muted">Account opening</td>
                  <td className="p-3 text-end fw-semibold text-success">FREE</td>
                </tr>
                <tr>
                  <td className="p-3 text-muted">AMC (Annual Maintenance)</td>
                  <td className="p-3 text-end fw-semibold">₹300 / year</td>
                </tr>
                <tr>
                  <td className="p-3 text-muted">DP charges (on sell)</td>
                  <td className="p-3 text-end fw-semibold">₹13.5 + GST</td>
                </tr>
                <tr>
                  <td className="p-3 text-muted">Payment gateway (UPI)</td>
                  <td className="p-3 text-end fw-semibold text-success">FREE</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Brojkerage;
