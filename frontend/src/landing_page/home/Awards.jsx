const Awards = () => {
  return (
    <section className="zd-section-subtle py-5 my-4">
      <div className="container py-2 py-md-4">
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-12 col-lg-6 text-center">
            <img
              src="media/images/largestBroker.svg"
              alt="Largest stock broker in India"
              className="img-fluid"
              style={{ maxWidth: "420px" }}
            />
          </div>
          <div className="col-12 col-lg-6">
            <span className="zd-feature-badge mb-3">
              #1 Retail Stock Broker in India
            </span>
            <h2 className="fs-2 fw-bold mb-3">
              Largest stock broker in India
            </h2>
            <p className="text-muted mb-4">
              2+ million Zerodha clients contribute to over 15% of all retail
              order volumes in India daily by trading and investing in:
            </p>
            <div className="row g-3 mb-4">
              <div className="col-12 col-sm-6">
                <ul className="list-unstyled d-flex flex-column gap-2 mb-0 text-secondary">
                  <li>
                    <i className="fa-solid fa-check text-primary me-2"></i>
                    Futures and Options
                  </li>
                  <li>
                    <i className="fa-solid fa-check text-primary me-2"></i>
                    Commodity derivatives
                  </li>
                  <li>
                    <i className="fa-solid fa-check text-primary me-2"></i>
                    Currency derivatives
                  </li>
                </ul>
              </div>
              <div className="col-12 col-sm-6">
                <ul className="list-unstyled d-flex flex-column gap-2 mb-0 text-secondary">
                  <li>
                    <i className="fa-solid fa-check text-primary me-2"></i>
                    Stocks &amp; IPOs
                  </li>
                  <li>
                    <i className="fa-solid fa-check text-primary me-2"></i>
                    Direct mutual funds
                  </li>
                  <li>
                    <i className="fa-solid fa-check text-primary me-2"></i>
                    Bonds &amp; Govt. Securities
                  </li>
                </ul>
              </div>
            </div>
            <img
              src="media/images/pressLogos.png"
              alt="Featured press logos"
              className="img-fluid opacity-75"
              style={{ maxWidth: "95%" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Awards;
