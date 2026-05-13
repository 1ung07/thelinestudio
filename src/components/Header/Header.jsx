import { useState } from "react";
import { useLocation } from "react-router-dom";
import Logo from "../Logo/Logo";
import Nav from "../Nav/Nav";
import "./Header.scss";

const Header = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const isEntertainment = pathname.startsWith("/entertainment");
  const isAbout = pathname.startsWith("/about");
  const isBlog = pathname.startsWith("/blog");
  const isContact = pathname.startsWith("/contact");
  const isShop = pathname.startsWith("/shop");
  const themeClass = isHome
    ? "header--home header--light"
    : isShop
      ? "header--shop header--dark"
    : isEntertainment || isAbout || isBlog || isContact
      ? "header--light"
      : "header--dark";

  return (
    <header
      className={`header header--visible ${themeClass} grid${isNavOpen ? " header--nav-open" : ""}`}
    >
      <Logo />

      <p className="header-status p7 ttu fw440">
        <span className="header-status__dot" />
        <span>CLOSED (10AM-6PM)</span>
      </p>

      <p className="header-location p7 ttu fw440">
        <span className="header-location__label">London, England</span>
        <a href="mailto:info@thelineanimation.com" className="header-location__email">
          info@thelineanimation.com
        </a>
      </p>

      <button
        aria-label={isNavOpen ? "Close navigation" : "Open navigation"}
        className="nav-toggle"
        type="button"
        onClick={() => setIsNavOpen((current) => !current)}
      >
        <svg
          className="nav-toggle__svg nav-toggle__svg--burger"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 52 14"
          aria-hidden="true"
        >
          <path d="M0 0h52v4H0z" />
          <path d="M0 10h52v4H0z" />
        </svg>
        <svg
          className="nav-toggle__svg nav-toggle__svg--close"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 52 23"
          aria-hidden="true"
        >
          <path d="M.8828 17.814 49.7468.029l1.3681 3.7587-48.864 17.785z" />
          <path d="m2.2519.477 48.864 17.7851-1.368 3.7588L.8838 4.2359z" />
        </svg>
      </button>

      <Nav isOpen={isNavOpen} onNavigate={() => setIsNavOpen(false)} />
    </header>
  );
};

export default Header;
