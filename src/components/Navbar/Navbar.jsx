import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="logo">
        <Link to="/">
          <span className="logo-mara">MARA</span>
          <span className="logo-atelier">ATELIER</span>
        </Link>
      </div>

      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/colecciones">Colecciones</Link>
        <Link to="/taller">El Taller</Link>
        <Link to="/contacto">Contacto</Link>
      </nav>
    </header>
  );
}

export default Navbar;