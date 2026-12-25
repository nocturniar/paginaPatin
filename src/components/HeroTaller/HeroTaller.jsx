import "./HeroTaller.css";
import hero from "../../assets/IMG_20260605_161635.jpg";

function HeroTaller() {

    return (

        <section
            className="hero-taller"
            style={{ backgroundImage:`url(${hero})` }}
        >

            <div className="overlay"/>

            <div className="hero-taller-content">

                <span>
                    MARA ATELIER
                </span>

                <h1>

                    El Taller

                </h1>

                <p>

                    Donde cada puntada comienza
                    con una idea.

                </p>

            </div>

        </section>

    )

}

export default HeroTaller;