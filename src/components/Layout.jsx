import { Link, NavLink, Outlet } from "react-router-dom";

// Shared chrome for every page: the sticky top bar with navigation, plus an
// <Outlet /> where the routed page is rendered.
export default function Layout() {
  // NavLink calls this with { isActive } so we can highlight the current tab.
  const navClass = ({ isActive }) =>
    `btn link nav-link${isActive ? " active" : ""}`;

  return (
    <div className="app">
      <header className="topbar">
        <Link to="/" className="logo">
          📝 Articly
        </Link>
        <nav className="nav">
          {/* `end` so "Home" is only active on the exact "/" path. */}
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navClass}>
            Contact
          </NavLink>
          <Link to="/write" className="btn primary">
            + Write article
          </Link>
        </nav>
      </header>

      <Outlet />
    </div>
  );
}
