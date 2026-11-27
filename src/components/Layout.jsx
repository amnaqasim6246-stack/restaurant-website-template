import { useEffect, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { RESTAURANT } from "../data/seed";
import FloatingActions from "./FloatingActions.jsx";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/menu", label: "Menu" },
  { to: "/deals", label: "Deals" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Layout() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  useEffect(() => {
    function onKey(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="logo" to="/" onClick={() => setOpen(false)}>
            <span className="logo-name">Ember</span>
            <span className="logo-amp">&</span>
            <span className="logo-name">Olive</span>
          </Link>
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            ☰
          </button>
          <nav className={open ? "site-nav is-open" : "site-nav"} id="site-nav" aria-label="Primary">
            <ul>
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.end}
                    className={({ isActive }) => (isActive ? "active" : undefined)}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <NavLink className="nav-admin" to="/admin" onClick={() => setOpen(false)}>
                  Admin
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <main id="main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong>{RESTAURANT.name}</strong>
            <p className="muted" style={{ color: "#efe6d6", margin: "0.35rem 0 0" }}>
              {RESTAURANT.address}
            </p>
          </div>
          <p style={{ margin: 0 }}>
            A demo restaurant site · <Link to="/admin/login">Kitchen admin</Link>
          </p>
        </div>
      </footer>
      <FloatingActions />
    </>
  );
}
