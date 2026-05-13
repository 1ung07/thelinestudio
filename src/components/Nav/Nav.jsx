import { assets } from "../../utils";
import { NavLink } from "react-router-dom";
import "./Nav.scss";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Entertainment", href: "/entertainment" },
  { label: "About", href: "/about" },
  { label: "Feed", href: "/blog" },
  { label: "Podcast", href: "/podcast" },
  { label: "Contact", href: "/contact" },
  { label: "Shop", href: "/shop" },
];

const Nav = ({ isOpen = false, onNavigate }) => {
  return (
    <nav className={`nav${isOpen ? " nav--open" : ""}`}>
      <div className="nav__wrapper">
        <ul className="nav__list">
          {navItems.map((item) => (
            <li className="nav-item p4 ttu slash-light" key={item.href}>
              <NavLink
                to={item.href}
                end={item.href === "/"}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `link--has-dot link nav-item__link${
                    isActive ? " router-link-active router-link-exact-active" : ""
                  }`
                }
              >
                <span className="dot--15 dot--red dot--filled dot" />
                <span className="link__label">{item.label}</span>
              </NavLink>
              <i className="nav-item__slash">/</i>
            </li>
          ))}
        </ul>

        <div className="nav__contact gutters">
          <p className="slash-light p7 ttu fw440">
            <em>/</em> Let&apos;s Talk
          </p>
          <a
            href="mailto:info@thelineanimation.com"
            rel="noopener noreferrer"
            target="_self"
            className="arrow-link--full-length arrow-link p1 fw440"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 22 19"
              className="arrow-link__svg arrow-link__svg--clone"
              aria-hidden="true"
            >
              <path d="m10.392 16.88 7.232-7.264-7.264-7.232 1.696-1.76 8.992 8.992-8.96 8.992zM.568 8.304h18.4v2.656H.568z" />
            </svg>
            <span className="arrow-link__label">info@thelineanimation.com</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 22 19"
              className="arrow-link__svg arrow-link__svg--main"
              aria-hidden="true"
            >
              <path d="m10.392 16.88 7.232-7.264-7.264-7.232 1.696-1.76 8.992 8.992-8.96 8.992zM.568 8.304h18.4v2.656H.568z" />
            </svg>
          </a>
        </div>

        <figure className="nav__fig">
          <picture className="base-image--fit base-image">
            <img src={assets.images.nav} alt="" width="780" height="912" />
          </picture>
        </figure>
      </div>
    </nav>
  );
};

export default Nav;
