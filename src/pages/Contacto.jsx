import HeroContacto from "../components/Contacto/HeroContacto";
import ContactoInfo from "../components/Contacto/ContactoInfo";
import Formulario from "../components/Contacto/Formulario";

function Contacto() {
  return (
    <>
      <HeroContacto />
      <section className="contacto-contenido">
        <ContactoInfo />
        <Formulario />
      </section>
    </>
  );
}

export default Contacto;