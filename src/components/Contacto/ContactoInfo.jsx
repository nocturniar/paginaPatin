import "./ContactoInfo.css";

const mensaje = `Hola Mara! 

Estuve viendo tu página web y quisiera consultarte por una idea que tengo.

¡Muchas gracias! `;

function ContactoInfo() {
  return (
    <section className="info-contacto">

      <h2>Hablemos.</h2>

      <p className="descripcion">
        Cada diseño comienza mucho antes de cortar la tela.
        <br /><br />
        Comienza con una conversación, una idea y la ilusión de crear algo único.
        <br /><br />
        Si tenés una idea, un dibujo o simplemente querés hacer una consulta,
        va a ser un placer ayudarte.
      </p>

      <div className="datos">

        <div className="dato">
          <span>📍</span>
          <div>
            <h3>Ubicación</h3>
            <p>Berisso, Buenos Aires</p>
          </div>
        </div>

        <div className="dato">
          <span>📱</span>
          <div>
            <h3>WhatsApp</h3>
            <a href={`https://wa.me/5492215664575?text=${encodeURIComponent(mensaje)}`} target="_blank" rel="noopener noreferrer">
              221 566-4575
            </a>
          </div>
        </div>

        <div className="dato">
            <span>📱</span>
            <div>
              <h3>Instagram</h3>
              <a href="https://www.instagram.com/atelier_maraa" target="_blank" rel="noopener noreferrer">
                 @atelier_maraa
              </a>
          </div>
        </div>

        <div className="dato">
          <span>🕘</span>
          <div>
            <h3>Horarios</h3>
            <p>Lunes a Sábados · 9:00 a 21:00</p>
          </div>
        </div>

      </div>

    </section>
  );
}

export default ContactoInfo;