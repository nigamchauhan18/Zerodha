import { Link } from "react-router-dom";

const LeftSection = ({
  imageURL,
  productName,
  productDescription,
  trtDemo,
  learnMore,
  googlePlay,
  appStore,
}) => {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-4 g-lg-5">
        <div className="col-12 col-lg-6 text-center">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>
        <div className="col-12 col-lg-6">
          <h2 className="fw-semibold mb-3">{productName}</h2>
          <p className="text-muted lh-lg">{productDescription}</p>
          <div className="d-flex flex-wrap gap-4 mb-4">
            <Link to="/login" className="fw-semibold text-decoration-none">
              {trtDemo} →
            </Link>
            <Link to="/about" className="fw-semibold text-decoration-none">
              {learnMore} →
            </Link>
          </div>
          <div className="d-flex flex-wrap gap-3">
            <a href="#google-play">
              <img src={googlePlay} alt="Google Play" className="img-fluid" />
            </a>
            <a href="#app-store">
              <img src={appStore} alt="App Store" className="img-fluid" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeftSection;
