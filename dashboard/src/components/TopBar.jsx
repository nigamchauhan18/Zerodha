import Menu from "./Menu";

const TopBar = ({ mobileTab, setMobileTab }) => {
  return (
    <div className="topbar-container">
      <div className="indices-container">
        <div className="index-ticker">
          <span className="index-name">NIFTY 50</span>
          <span className="index-points up">24,619.45</span>
          <span className="index-percent">+0.42%</span>
        </div>
        <div className="index-ticker">
          <span className="index-name">SENSEX</span>
          <span className="index-points up">81,245.10</span>
          <span className="index-percent">+0.38%</span>
        </div>
      </div>
      <Menu mobileTab={mobileTab} setMobileTab={setMobileTab} />
    </div>
  );
};

export default TopBar;
