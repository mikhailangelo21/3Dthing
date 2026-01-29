import { NavLink } from "react-router-dom";
import { BRAND } from "../config";

export default function Navbar() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <div className="brand">
          <div className="brand-title">{BRAND.name}</div>
          <div className="brand-subtitle">{BRAND.tagline}</div>
        </div>

        <nav className="nav-links">
          <NavLink to="/printing" className={({ isActive }) => (isActive ? "active" : "")}>
            Printing
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => (isActive ? "active" : "")}>
            Products
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
