const FRONTEND_URL =
  import.meta.env.VITE_FRONTEND_URL || "http://localhost:5173";

const APPS = [
  {
    name: "Console",
    tag: "Backoffice & Reports",
    desc: "View P&L reports, tax statements, tradebooks, and portfolio analytics.",
  },
  {
    name: "Coin",
    tag: "Mutual Funds",
    desc: "Invest in commission-free direct mutual funds and sovereign gold bonds.",
  },
  {
    name: "Varsity",
    tag: "Education",
    desc: "Structured stock market lessons covering technicals, F&O, and personal finance.",
  },
  {
    name: "Sensibull",
    tag: "Options",
    desc: "Build option strategies, inspect open interest, and analyze Greeks.",
  },
  {
    name: "Streak",
    tag: "Algo Trading",
    desc: "Create, backtest, and deploy systematic strategies without writing code.",
  },
  {
    name: "Kite Connect API",
    tag: "Developer",
    desc: "Build custom trading bots and execution tools with simple HTTP/JSON APIs.",
  },
];

const Apps = () => {
  return (
    <>
      <h3 className="title">Zerodha Ecosystem Apps</h3>
      <div className="apps-grid">
        {APPS.map((app) => (
          <div className="app-card" key={app.name}>
            <div>
              <span
                className="client-badge"
                style={{ display: "inline-block", marginBottom: "10px" }}
              >
                {app.tag}
              </span>
              <h4>{app.name}</h4>
              <p>{app.desc}</p>
            </div>
            <a
              href={`${FRONTEND_URL}/products`}
              className="btn btn-blue"
              style={{ alignSelf: "flex-start" }}
            >
              Explore →
            </a>
          </div>
        ))}
      </div>
    </>
  );
};

export default Apps;
