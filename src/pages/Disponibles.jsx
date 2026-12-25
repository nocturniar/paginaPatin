import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import "./Disponibles.css";

function Disponibles() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let cancelado = false;

    async function obtenerProductos() {
      const { data, error } = await supabase
        .from("productos")
        .select("*")
        .eq("disponible", true)
        .order("creado_en", { ascending: false });

      if (cancelado) return;

      if (error) {
        console.error("Error al obtener productos:", error);
        setCargando(false);
        return;
      }

      setProductos(data || []);
      setCargando(false);
    }

    obtenerProductos();

    return () => {
      cancelado = true;
    };
  }, []);

  if (cargando) {
    return (
      <main className="disponibles">
        <p className="cargando">
          Preparando las piezas disponibles...
        </p>
      </main>
    );
  }

  return (
    <main className="disponibles">
      <section className="disponibles-hero">
        <span>MARА ATELIER</span>
        <h1>Disponibles</h1>
        <p>
          Piezas únicas, confeccionadas con dedicación
          y listas para encontrar una nueva historia.
        </p>
      </section>

      <section className="productos">
        {productos.length === 0 ? (
          <div className="sin-productos">
            <h2>Próximamente.</h2>
            <p>
              Estamos preparando nuevas piezas para vos.
            </p>
          </div>
        ) : (
          <div className="productos-grid">
            {productos.map((producto) => (
              <article className="producto-card" key={producto.id}>
                <div className="producto-imagen">
                  {producto.imagen_url ? (
                    <img
                      src={producto.imagen_url}
                      alt={producto.nombre}
                    />
                  ) : (
                    <div className="sin-imagen">Sin imagen</div>
                  )}
                </div>

                <div className="producto-info">
                  <span className="producto-categoria">
                    {producto.categoria}
                  </span>
                  <h2>{producto.nombre}</h2>

                  {producto.descripcion && (
                    <p>{producto.descripcion}</p>
                  )}

                  {producto.talle && (
                    <span>Talle: {producto.talle}</span>
                  )}

                  <strong>
                    ${Number(producto.precio).toLocaleString("es-AR")}
                  </strong>

                  <button>Agregar al carrito</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Disponibles;