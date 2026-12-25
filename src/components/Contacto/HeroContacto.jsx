import "./HeroContacto.css";
import hero from "../../assets/hero-contacto.jpg"; // después elegimos la foto

function HeroContacto() {
  return (
    <section
      className="hero-contacto"
      style={{ backgroundImage: `url(${hero})` }}
    >
      <div className="overlay"></div>

      <div className="contenido">

        <span>MARA ATELIER</span>

        <h1>Contacto</h1>

        <p>
          Cada creación comienza con una idea.
          <br />
          Estamos listas para escuchar la tuya.
        </p>

      </div>
    </section>
  );
}

export default HeroContacto;