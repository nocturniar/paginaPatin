import "./Hero.css";
import hero from "../../assets/1000136584.jpg";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${hero})` }}
    >
      <div className="overlay"></div>

      <div className="hero-content">

        <p className="subtitle">
          Costura artesanal • Diseños personalizados
        </p>

        <h1>
          MARA
        </h1>

        <h2>
          ATELIER
        </h2>

        <p className="description">
          Diseños únicos confeccionados con pasión para acompañar
          cada historia, desde la pista hasta los momentos más especiales.
        </p>

        <Link to="/colecciones" className="button">
          Descubrir colección
        </Link>

      </div>
    </section>
  );
}

export default Hero;