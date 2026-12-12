import { Link } from "react-router-dom";

const Pricing = () => {
  return (
    <section className="zd-section-subtle py-5 my-3">
      <div className="container py-2">
        <div className="row align-items-center g-4">
          <div className="col-12 col-lg-5">
            <span className="zd-feature-badge mb-3">Transparent Charges</span>
            <h2 className="fs-2 fw-bold mb-3">Unbeatable pricing</h2>
            <p className="text-muted mb-4">
              We pioneered the concept of discount broking and price
              transparency in India. Flat fees and no hidden charges.
            </p>
            <Link to="/pricing" className="zd-btn-outline">
              See pricing <i className="fa-solid fa-arrow-right-long"></i>
            </Link>
          </div>
          <div className="col-12 col-lg-7">
            <div className="row text-center g-3">
              <div className="col-12 col-sm-6">
                <div className="zd-card p-4 h-100">
                  <div className="display-5 fw-bold text-primary mb-2">₹0</div>
                  <p className="text-muted small mb-0">
                    Free equity delivery and direct mutual funds
                  </p>
                </div>
              </div>
              <div className="col-12 col-sm-6">
                <div className="zd-card p-4 h-100">
                  <div className="display-5 fw-bold text-primary mb-2">₹20</div>
                  <p className="text-muted small mb-0">
                    Flat fee on Intraday and F&amp;O orders
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
