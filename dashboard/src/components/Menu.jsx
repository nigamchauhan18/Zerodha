import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { Menu as MenuIcon, Close } from "@mui/icons-material";
import { useAuth } from "../context/AuthContext";

const FRONTEND_URL =
  import.meta.env.VITE_FRONTEND_URL || "http://localhost:5173";

const NAV_ITEMS = [
  { label: "Dashboard", path: "/" },
  { label: "Orders", path: "/orders" },
  { label: "Holdings", path: "/holdings" },
  { label: "Positions", path: "/positions" },
  { label: "Funds", path: "/funds" },
  { label: "Apps", path: "/apps" },
];

const Menu = ({ setMobileTab }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsProfileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const initials = (user?.name || "ZU")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  const handleNavClick = (path) => {
    setIsMobileDrawerOpen(false);
    setMobileTab?.("portfolio");
    navigate(path);
  };

  return (
    <>
      <div className="menu-container">
        <div className="menu-brand-wrap">
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setIsMobileDrawerOpen((v) => !v)}
            aria-label="Toggle navigation menu"
          >
            {isMobileDrawerOpen ? (
              <Close fontSize="small" />
            ) : (
              <MenuIcon fontSize="small" />
            )}
          </button>
          <Link to="/" onClick={() => setMobileTab?.("portfolio")}>
            <img src="/logo.png" alt="Kite" className="logo" />
          </Link>
        </div>

        <div className="menus">
          <ul>
            {NAV_ITEMS.map((item) => {
              const isSelected = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <Link
                    style={{ textDecoration: "none" }}
                    to={item.path}
                    onClick={() => setMobileTab?.("portfolio")}
                  >
                    <p className={isSelected ? "menu selected" : "menu"}>
                      {item.label}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>

          <span className="margin-header-pill">
            ₹{(user?.funds?.availableMargin ?? 0).toLocaleString("en-IN")}
          </span>

          <div className="menu-divider" />

          <div className="profile-wrapper" ref={dropdownRef}>
            <button
              type="button"
              className="profile"
              onClick={() => setIsProfileDropdownOpen((v) => !v)}
            >
              <div className="avatar">{initials || "ZU"}</div>
              <p className="username">{user?.clientId || "USERID"}</p>
            </button>

            {isProfileDropdownOpen && (
              <div className="profile-dropdown">
                <div className="profile-dropdown-head">
                  <div className="profile-dropdown-name">{user?.name}</div>
                  <div className="profile-dropdown-email">{user?.email}</div>
                </div>

                <button
                  type="button"
                  className="profile-dropdown-item"
                  onClick={() => {
                    setIsProfileDropdownOpen(false);
                    handleNavClick("/profile");
                  }}
                >
                  <span>My Profile</span>
                  <span>{user?.clientId}</span>
                </button>

                <button
                  type="button"
                  className="profile-dropdown-item"
                  onClick={() => {
                    setIsProfileDropdownOpen(false);
                    handleNavClick("/funds");
                  }}
                >
                  <span>Available Margin</span>
                  <span>
                    ₹{(user?.funds?.availableMargin ?? 0).toLocaleString("en-IN")}
                  </span>
                </button>

                <a
                  href={FRONTEND_URL}
                  className="profile-dropdown-item"
                  onClick={() => setIsProfileDropdownOpen(false)}
                >
                  <span>Zerodha Website</span>
                  <span>↗</span>
                </a>

                <button
                  type="button"
                  className="profile-dropdown-item danger"
                  onClick={() => {
                    setIsProfileDropdownOpen(false);
                    logout();
                  }}
                >
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {isMobileDrawerOpen && (
        <div className="mobile-drawer">
          {[...NAV_ITEMS, { label: "My Profile", path: "/profile" }].map(
            (item) => (
              <Link
                key={item.path}
                to={item.path}
                className={location.pathname === item.path ? "active" : ""}
                onClick={() => handleNavClick(item.path)}
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      )}
    </>
  );
};

export default Menu;
