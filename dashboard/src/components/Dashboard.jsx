import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import {
  ShowChart,
  BookmarkBorder,
  ReceiptLong,
  AccountBalanceWallet,
  PieChartOutlined,
} from "@mui/icons-material";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";
import Orders from "./Orders";
import Positions from "./Positions";
import Profile from "./Profile";
import Summary from "./Summary";
import WatchList from "./WatchList";
import { GeneralContextProvider } from "./GeneralContext";

const Dashboard = ({ mobileTab, setMobileTab }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const goPortfolioRoute = (path) => {
    setMobileTab("portfolio");
    navigate(path);
  };

  return (
    <GeneralContextProvider>
      <div className="dashboard-container">
        <WatchList
          className={mobileTab === "watchlist" ? "" : "mobile-hidden"}
        />

        <div
          className={`content ${
            mobileTab === "watchlist" ? "mobile-hidden" : ""
          }`}
        >
          <Routes>
            <Route path="/" element={<Summary />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/holdings" element={<Holdings />} />
            <Route path="/positions" element={<Positions />} />
            <Route path="/funds" element={<Funds />} />
            <Route path="/apps" element={<Apps />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
        <button
          type="button"
          className={mobileTab === "watchlist" ? "active" : ""}
          onClick={() => setMobileTab("watchlist")}
        >
          <BookmarkBorder fontSize="small" />
          <span>Watchlist</span>
        </button>
        <button
          type="button"
          className={
            mobileTab === "portfolio" && location.pathname === "/" ? "active" : ""
          }
          onClick={() => goPortfolioRoute("/")}
        >
          <ShowChart fontSize="small" />
          <span>Summary</span>
        </button>
        <button
          type="button"
          className={
            mobileTab === "portfolio" && location.pathname === "/orders"
              ? "active"
              : ""
          }
          onClick={() => goPortfolioRoute("/orders")}
        >
          <ReceiptLong fontSize="small" />
          <span>Orders</span>
        </button>
        <button
          type="button"
          className={
            mobileTab === "portfolio" && location.pathname === "/holdings"
              ? "active"
              : ""
          }
          onClick={() => goPortfolioRoute("/holdings")}
        >
          <PieChartOutlined fontSize="small" />
          <span>Holdings</span>
        </button>
        <button
          type="button"
          className={
            mobileTab === "portfolio" && location.pathname === "/funds"
              ? "active"
              : ""
          }
          onClick={() => goPortfolioRoute("/funds")}
        >
          <AccountBalanceWallet fontSize="small" />
          <span>Funds</span>
        </button>
      </nav>
    </GeneralContextProvider>
  );
};

export default Dashboard;
