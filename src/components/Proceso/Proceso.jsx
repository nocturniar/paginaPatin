import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import "./Proceso.css";

const pasos = [

    {
        titulo:"Nos contás tu idea",
        descripcion:"Cada proyecto comienza con una conversación. Escuchamos tus ideas, tus necesidades y el estilo que imaginás para crear un diseño único."
    },

    {
        titulo:"Diseñamos juntas",
        descripcion:"Elegimos telas, colores, detalles y terminaciones hasta encontrar la propuesta perfecta."
    },

    {
        titulo:"Comienza la confección",
        descripcion:"Cada prenda se realiza de forma artesanal, cuidando cada costura, aplicación y detalle."
    },

    {
        titulo:"Pruebas y ajustes",
        descripcion:"Realizamos las pruebas necesarias para asegurar comodidad, movimiento y un calce perfecto."
    },

    {
        titulo:"Es momento de brillar",
        descripcion:"La prenda está lista para acompañar un momento especial y convertirse en parte de un recuerdo inolvidable."
    }

];

function Proceso(){

    const [abierto,setAbierto]=useState(null);

    return(

        <section className="proceso">

            <span>

                CÓMO TRABAJAMOS

            </span>

            <h2>

                Así nace
                cada diseño.

            </h2>

            <div className="accordion">

                {pasos.map((paso,index)=>(

                    <div
                        className="item"
                        key={index}
                    >

                        <button 
                           onClick={() => setAbierto(abierto === index ? null : index)}>

                           <span>
                             {abierto === index ? (<Minus size={20} />) : (<Plus size={20} />)}
                           </span>

                        </button>

                        {
                            abierto===index &&

                            <div className="contenido">

                                <p>

                                    {paso.descripcion}

                                </p>

                            </div>

                        }

                    </div>

                ))}

            </div>

        </section>

    )

}

export default Proceso;