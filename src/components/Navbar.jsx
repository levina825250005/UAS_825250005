import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Collapse } from "bootstrap";
import Logo from "./Logo.jsx";
import { menuItems } from "../data/data.js";

// Navbar memakai komponen Bootstrap yang navbar-expand-lg, navbar-toggler (collapse), dan dropdown
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false); // navbar jadi sticky + bayangan saat scroll
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = document.getElementById("navMenu");
    const inst = el && Collapse.getInstance(el);
    if (inst) inst.hide();
  }, [location.pathname]);

  return (
    <header className={`navbar-wrap ${scrolled ? "sticky" : ""}`}>
      <nav className="navbar navbar-expand-lg">
        <div className="container nav-inner">
          <Logo />

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navMenu"
            aria-controls="navMenu"
            aria-expanded="false"
            aria-label="Menu"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="navMenu">
            <ul className="navbar-nav">
              {menuItems.map((item) =>
                item.sub ? (
                  <li key={item.label} className="nav-item dropdown">
                    <a
                      className="nav-link dropdown-toggle"
                      href="#"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                      onClick={(e) => e.preventDefault()}
                    >
                      {item.label}
                    </a>
                    <ul className="dropdown-menu">
                      {item.sub.map((s) => (
                        <li key={s.label}>
                          {s.to.startsWith("/") ? (
                            <NavLink className="dropdown-item" to={s.to} end>
                              {s.label}
                            </NavLink>
                          ) : (
                            <a className="dropdown-item" href="#" onClick={(e) => e.preventDefault()}>
                              {s.label}
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.label} className="nav-item">
                    {item.to && item.to.startsWith("/") ? (
                      <NavLink to={item.to} className="nav-link">
                        {item.label}
                      </NavLink>
                    ) : (
                      <Link to="#" className="nav-link" onClick={(e) => e.preventDefault()}>
                        {item.label}
                      </Link>
                    )}
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
