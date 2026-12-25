import "./Valores.css";
import { Scissors, Sparkles, HeartHandshake, Gem } from "lucide-react";

const valores = [
  {
    icono: <Scissors size={34} />,
    titulo: "Confección a medida",
    texto:
      "Cada prenda se adapta a quien la va a usar, buscando un calce cómodo y único."
  },
  {
    icono: <Sparkles size={34} />,
    titulo: "Diseño personalizado",
    texto:
      "Cada proyecto comienza escuchando ideas para crear una prenda que refleje la personalidad de quien la viste."
  },
  {
    icono: <HeartHandshake size={34} />,
    titulo: "Pruebas y ajustes",
    texto:
      "Cada diseño pasa por las pruebas necesarias hasta lograr el resultado esperado."
  },
  {
    icono: <Gem size={34} />,
    titulo: "Detalles artesanales",
    texto:
      "Bordados, aplicaciones y terminaciones realizadas con paciencia y dedicación."
  }
];

function Valores() {
  return (
    <section className="valores">

      <h2>
        Lo que hace especial
        <br />
        cada diseño.
      </h2>

      <div className="cards">

        {valores.map((valor, index) => (

          <article
            key={index}
            className="card"
          >

            <div className="icono">
              {valor.icono}
            </div>

            <h3>{valor.titulo}</h3>

            <p>{valor.texto}</p>

          </article>

        ))}

      </div>

    </section>
  );
}

export default Valores;