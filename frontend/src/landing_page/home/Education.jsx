const Education = () => {
  return (
    <section className="container my-5 py-3">
      <div className="row align-items-center g-4 g-lg-5">
        <div className="col-12 col-lg-6 text-center">
          <img
            src="media/images/education.svg"
            alt="Market education"
            className="img-fluid"
            style={{ maxWidth: "360px" }}
          />
        </div>
        <div className="col-12 col-lg-6">
          <span className="zd-teal-badge mb-3">Learn &amp; Grow</span>
          <h2 className="mb-3 fs-2 fw-bold">Free and open market education</h2>
          <div className="zd-card p-3 mb-3">
            <p className="text-muted small mb-2">
              Varsity, the largest online stock market education book in the
              world covering everything from the basics to advanced trading.
            </p>
            <a href="#varsity" className="fw-semibold text-decoration-none small">
              Explore Varsity <i className="fa-solid fa-arrow-right-long"></i>
            </a>
          </div>
          <div className="zd-card p-3">
            <p className="text-muted small mb-2">
              TradingQ&amp;A, the most active trading and investment community in
              India for all your market related queries.
            </p>
            <a
              href="#tradingqna"
              className="fw-semibold text-decoration-none small"
            >
              Visit TradingQ&amp;A{" "}
              <i className="fa-solid fa-arrow-right-long"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
