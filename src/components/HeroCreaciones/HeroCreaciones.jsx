import "./HeroCreaciones.css";
import hero from "../../assets/hero-creaciones1.jpg";

function HeroCreaciones() {

    return (

        <section
            className="hero-creaciones"
            style={{ backgroundImage:`url(${hero})` }}
        >

            <div className="overlay"></div>

            <div className="hero-creaciones-content">

                <span>MARA ATELIER</span>

                <h1>Creaciones</h1>

                <p>
                    Cada diseño refleja una historia,
                    una idea y muchas horas de trabajo artesanal.
                </p>

            </div>

        </section>

    )

}

export default HeroCreaciones;