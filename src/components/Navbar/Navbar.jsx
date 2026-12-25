
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="logo">
        <Link to="/" onClick={closeMenu}>
          <span className="logo-mara">MARA</span>
          <span className="logo-atelier">ATELIER</span>
        </Link>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className={menuOpen ? "nav-links active" : "nav-links"}>
        <Link to="/" onClick={closeMenu}>Inicio</Link>
        <Link to="/colecciones" onClick={closeMenu}>Colecciones</Link>
        <Link to="/taller" onClick={closeMenu}>El Taller</Link>
        <Link to="/contacto" onClick={closeMenu}>Contacto</Link>
      </nav>
    </header>
  );
}

export default Navbar;
