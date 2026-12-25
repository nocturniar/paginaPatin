import "./HistoriaTaller.css";
import historia from "../../assets/1000365321.jpg";

function HistoriaTaller() {
  return (
    <section className="historia-taller">

      <div className="titulo">

        <span>NUESTRA FILOSOFÍA</span>

        <h2>
          Más que confeccionar
          <br />
          una prenda.
        </h2>

      </div>

      <div className="imagen">

        <img
          src={historia}
          alt="Mara confeccionando un diseño"
        />

      </div>

      <div className="texto">

        <p>

          Cada creación comienza mucho antes de cortar la tela.

        </p>

        <p>

          Todo empieza escuchando una idea, imaginando colores,
          eligiendo detalles y acompañando cada prueba hasta
          encontrar el resultado perfecto.

        </p>

        <p>

          Trabajo de manera completamente artesanal,
          confeccionando cada prenda a medida para que quien la use
          se sienta cómoda, segura y feliz.

        </p>

      </div>

    </section>
  );
}

export default HistoriaTaller;