import "./Formulario.css";
import { useState } from "react";

function Formulario() {

  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [tipo, setTipo] = useState("Malla de patín");
  const [idea, setIdea] = useState("");

  function enviarWhatsApp() {

    const mensaje = `
Hola Mara! 🌸

Estuve viendo tu página web y me encantó tu trabajo.

Quisiera consultarte por una idea que tengo.

👤 Mi nombre es: ${nombre}

📱 Mi teléfono es: ${telefono}

🪡 Estoy buscando: ${tipo}

💬 Mi idea:
${idea}

¡Muchas gracias! 💜
`;

    window.open(
      `https://wa.me/5492215664575?text=${encodeURIComponent(mensaje)}`,
      "_blank"
    );
  }

  return (

    <section className="formulario">

      <h2>Contanos tu idea</h2>

      <p>
        Cada proyecto es único.
        Completá estos datos y comenzamos a crear juntos.
      </p>

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <input
        type="text"
        placeholder="Teléfono"
        value={telefono}
        onChange={(e) => setTelefono(e.target.value)}
      />

      <select
        value={tipo}
        onChange={(e) => setTipo(e.target.value)}
      >

        <option>Malla de patín</option>
        <option>Traje</option>
        <option>Accesorios</option>
        <option>Otro</option>

      </select>

      <textarea
        rows="6"
        placeholder="Contanos tu idea..."
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
      />

      <button onClick={enviarWhatsApp}>

        ✨ Comenzar mi proyecto

      </button>

    </section>

  );
}

export default Formulario;