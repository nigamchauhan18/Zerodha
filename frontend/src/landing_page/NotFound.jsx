import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="container py-5 my-5 text-center">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <h1 className="display-5 fw-bold mb-3">404 Not Found</h1>
          <p className="text-muted mb-4">
            Sorry, the page you are looking for does not exist.
          </p>
          <Link to="/" className="zd-btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
