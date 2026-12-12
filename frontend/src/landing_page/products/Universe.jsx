import { Link } from "react-router-dom";

const PARTNER_ITEMS = [
  {
    img: "media/images/zerodhaFundhouse.png",
    alt: "Zerodha Fund House",
    desc: "Our asset management venture that is creating simple and transparent index funds to help you save for your goals.",
  },
  {
    img: "media/images/sensibullLogo.svg",
    alt: "Sensibull",
    desc: "Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more.",
  },
  {
    img: "media/images/goldenpiLogo.png",
    alt: "Tijori",
    desc: "Investment research platform that offers detailed insights on stocks, sectors, supply chains, and more.",
  },
  {
    img: "media/images/streakLogo.png",
    alt: "Streak",
    desc: "Systematic trading platform that allows you to create and backtest strategies without coding.",
  },
  {
    img: "media/images/smallcaseLogo.png",
    alt: "smallcase",
    desc: "Thematic investing platform that helps you invest in diversified baskets of stocks and ETFs.",
  },
  {
    img: "media/images/dittoLogo.png",
    alt: "Ditto",
    desc: "Personalized advice on life and health insurance. No spam and no mis-selling.",
  },
];

const Universe = () => {
  return (
    <section className="zd-section-subtle py-5">
      <div className="container">
        <div className="row text-center mb-4">
          <div className="col-12">
            <span className="zd-feature-badge mb-2">Partner Ecosystem</span>
            <h2 className="fs-2 fw-bold">The Zerodha Universe</h2>
            <p className="text-muted mt-2">
              Extend your trading and investment experience even further with
              our partner platforms
            </p>
          </div>
        </div>

        <div className="row g-4 justify-content-center">
          {PARTNER_ITEMS.map((item) => (
            <div key={item.alt} className="col-12 col-sm-6 col-lg-4">
              <div className="zd-card p-4 text-center h-100">
                <div
                  className="d-flex align-items-center justify-content-center mb-3"
                  style={{ height: "54px" }}
                >
                  <img
                    src={item.img}
                    alt={item.alt}
                    style={{
                      maxHeight: "44px",
                      maxWidth: "165px",
                      width: "auto",
                    }}
                  />
                </div>
                <p className="text-muted small mb-0">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-5">
          <Link to="/signup" className="zd-btn-primary px-4 py-2 fs-6">
            Sign up for free
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Universe;
