const Team = () => {
  return (
    <div className="container py-4 py-md-5">
      <div className="row mb-4">
        <h1 className="fs-3 fw-semibold text-center">People</h1>
      </div>
      <div
        className="row align-items-center g-4"
        style={{ fontSize: "16px", lineHeight: "1.8" }}
      >
        <div className="col-12 col-md-5 text-center">
          <img
            src="media/images/nithinKamath.jpg"
            alt="Nithin Kamath"
            className="img-fluid rounded-circle shadow-sm"
            style={{ maxWidth: "240px" }}
          />
          <h5 className="mt-4 mb-1 fw-semibold">Nithin Kamath</h5>
          <h6 className="text-muted">Founder, CEO</h6>
        </div>
        <div className="col-12 col-md-7 text-muted">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on{" "}
            <a href="#home" className="text-decoration-none">
              Homepage
            </a>{" "}
            /{" "}
            <a href="#qna" className="text-decoration-none">
              TradingQnA
            </a>{" "}
            /{" "}
            <a href="#twitter" className="text-decoration-none">
              Twitter
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Team;
