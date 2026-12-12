import { Link } from "react-router-dom";

const TRUST_PILLARS = [
  {
    title: "Customer-first always",
    desc: "That's why 1.3+ crore customers trust Zerodha with ₹3.5+ lakh crores worth of equity investments.",
  },
  {
    title: "No spam or gimmicks",
    desc: 'No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.',
  },
  {
    title: "The Zerodha universe",
    desc: "Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.",
  },
  {
    title: "Do better with money",
    desc: "With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.",
  },
];

const Stats = () => {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-4 g-lg-5">
        <div className="col-12 col-lg-6">
          <span className="zd-teal-badge mb-3">Built for Long-Term Trust</span>
          <h2 className="fs-2 fw-bold mb-4">Trust with confidence</h2>
          <div className="d-flex flex-column gap-3">
            {TRUST_PILLARS.map((item) => (
              <div key={item.title} className="zd-card p-3">
                <h3 className="fs-6 fw-bold mb-1">{item.title}</h3>
                <p className="text-muted small mb-0">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="col-12 col-lg-6 text-center">
          <img
            src="media/images/ecosystem.png"
            alt="Zerodha Ecosystem"
            className="img-fluid mb-4"
          />
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link to="/products" className="zd-btn-outline">
              Explore our products{" "}
              <i className="fa-solid fa-arrow-right-long"></i>
            </Link>
            <Link to="/login" className="zd-btn-primary">
              Try Kite demo <i className="fa-solid fa-arrow-right-long"></i>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
