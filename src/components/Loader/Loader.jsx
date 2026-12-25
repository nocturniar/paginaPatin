import "./Loader.css";
import logo from "../../assets/logo.png"; 

function Loader() {
  return (
    <div className="loader">

      <img src={logo} alt="Mara Atelier" className="loader-logo" />

      <h1>MARA</h1>

      <h2>ATELIER</h2>

      <p>Costura artesanal • Diseños personalizados</p>

      <span>Cada diseño comienza con una idea.</span>

    </div>
  );
}

export default Loader;