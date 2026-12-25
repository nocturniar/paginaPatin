import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-logo">

        <h2>MARA ATELIER</h2>

        <p>
          Diseños personalizados confeccionados
          <br />
          con dedicación, delicadeza y pasión.
        </p>

      </div>

      <div className="footer-line"></div>

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Mara Atelier.
          Todos los derechos reservados.
        </p>

        <p className="credits">

          Diseñada y desarrollada con mucho cariño por Abril Aranda ✦ con una pequeña asistencia de ChatGPT

        </p>

      </div>

    </footer>
  );
}

export default Footer;