const Hero = () => {
  return (
    <div className="container py-5">
      <div className="row text-center pb-4">
        <div className="col-12">
          <span className="zd-feature-badge mb-2">Simple &amp; Transparent</span>
          <h1 className="fw-bold">Charges</h1>
          <p className="pt-2 fs-5 text-muted">List of all charges and taxes</p>
        </div>
      </div>
      <div className="row text-center g-4 mt-1">
        <div className="col-12 col-md-4">
          <div className="zd-card p-4 h-100">
            <img
              src="media/images/pricing0.svg"
              alt="Free equity delivery"
              className="img-fluid mb-3"
              style={{ maxWidth: "170px" }}
            />
            <h2 className="fs-4 fw-bold">Free equity delivery</h2>
            <p className="pt-2 text-muted small mb-0">
              All equity delivery investments (NSE, BSE) are absolutely free —
              ₹0 brokerage.
            </p>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="zd-card p-4 h-100">
            <img
              src="media/images/intradayTrades.svg"
              alt="Intraday and F&O trades"
              className="img-fluid mb-3"
              style={{ maxWidth: "170px" }}
            />
            <h2 className="fs-4 fw-bold">Intraday and F&amp;O trades</h2>
            <p className="pt-2 text-muted small mb-0">
              Flat ₹20 or 0.03% (whichever is lower) per executed order on
              intraday trades across equity, currency, and commodity trades.
              Flat ₹20 on all option trades.
            </p>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="zd-card p-4 h-100">
            <img
              src="media/images/pricingMF.svg"
              alt="Free direct MF"
              className="img-fluid mb-3"
              style={{ maxWidth: "170px" }}
            />
            <h2 className="fs-4 fw-bold">Free direct MF</h2>
            <p className="pt-2 text-muted small mb-0">
              All direct mutual fund investments are absolutely free — ₹0
              commissions &amp; DP charges.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
