import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout, getDashboardUrl } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar navbar-expand-lg fixed-top zd-navbar">
      <div className="container py-1">
        <Link
          className="navbar-brand d-flex align-items-center"
          to="/"
          onClick={closeMenu}
        >
          <img
            className="zd-brand-logo"
            src="media/images/logo.svg"
            alt="Zerodha Logo"
          />
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          aria-controls="navbarSupportedContent"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center gap-lg-1">
            <li className="nav-item">
              <NavLink
                className="nav-link zd-nav-link"
                to="/about"
                onClick={closeMenu}
              >
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link zd-nav-link"
                to="/products"
                onClick={closeMenu}
              >
                Products
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link zd-nav-link"
                to="/pricing"
                onClick={closeMenu}
              >
                Pricing
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link zd-nav-link"
                to="/support"
                onClick={closeMenu}
              >
                Support
              </NavLink>
            </li>

            {user ? (
              <>
                <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                  <span className="zd-user-pill">
                    <i className="fa-regular fa-circle-user"></i>
                    <span>
                      {user.name?.split(" ")[0]} • {user.clientId}
                    </span>
                  </span>
                </li>
                <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                  <a
                    href={getDashboardUrl()}
                    className="zd-btn-primary w-100"
                    onClick={closeMenu}
                  >
                    Open Kite <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                </li>
                <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                  <button
                    type="button"
                    onClick={() => {
                      closeMenu();
                      logout();
                    }}
                    className="zd-btn-outline w-100"
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                  <Link
                    className="zd-btn-outline w-100"
                    to="/login"
                    onClick={closeMenu}
                  >
                    Login
                  </Link>
                </li>
                <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                  <Link
                    className="zd-btn-primary w-100"
                    to="/signup"
                    onClick={closeMenu}
                  >
                    Sign up
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
