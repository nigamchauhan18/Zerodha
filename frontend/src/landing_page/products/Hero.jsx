import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="container">
      <div className="row text-center border-bottom py-5">
        <div className="col-12">
          <h1 className="fs-2 fw-semibold mt-3">Zerodha Products</h1>
          <p className="fs-5 text-muted mt-2">
            Sleek, modern, and intuitive trading platforms
          </p>
          <p className="mt-2 mb-3">
            Check out our{" "}
            <Link to="/pricing" className="text-decoration-none fw-medium">
              investment offerings →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
