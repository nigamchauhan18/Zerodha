import { Link } from "react-router-dom";

const Hero = ({ searchQuery = "", onSearchChange }) => {
  return (
    <div className="suport_BG">
      <div className="support_HERO">
        <h1>Support Portal</h1>
        <Link to="/login">Track / My tickets</Link>
      </div>
      <div className="support_INPUT">
        <div>
          <i className="fa-solid fa-magnifying-glass"></i>
          <input
            type="text"
            placeholder="Eg: How do I open my account, How do I activate F&O..."
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
