import "./Historia.css";
import historiaImg from "../../assets/1000365322.jpg";
import { Link } from "react-router-dom";

function Historia() {

    return (

        <section className="historia">

            <div className="historia-imagen">

                <img
                    src={historiaImg}
                    alt="Mara confeccionando un vestido"
                />

            </div>

            <div className="historia-texto">

                <span className="detalle">
                    NUESTRA HISTORIA
                </span>

                <h2>
                    Cada diseño comienza
                    <br />
                    con una historia.
                </h2>

                <p>

                    Desde hace años, Mara transforma ideas en prendas
                    confeccionadas artesanalmente.

                </p>

                <p>

                    Cada vestido, maya, disfraz o accesorio nace
                    escuchando a quien lo va a usar, realizando
                    las pruebas necesarias y cuidando cada detalle
                    para lograr un resultado único.

                </p>

                <Link to="/taller" className="btn-principal">
                  Conocé el taller
                </Link>

            </div>

        </section>

    );

}

export default Historia;