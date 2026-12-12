import { Link } from "react-router-dom";

const RightSection = ({
  imageURL,
  productName,
  productDescription,
  learnMore,
}) => {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-4 g-lg-5 flex-column-reverse flex-lg-row">
        <div className="col-12 col-lg-6">
          <h2 className="fw-semibold mb-3">{productName}</h2>
          <p className="text-muted lh-lg">{productDescription}</p>
          <Link to="/signup" className="fw-semibold text-decoration-none">
            {learnMore} →
          </Link>
        </div>
        <div className="col-12 col-lg-6 text-center">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>
      </div>
    </div>
  );
};

export default RightSection;
