import { useState } from "react";

import "./Categorias.css";

import Galeria from "../Galeria/Galeria";

const categorias = [

    {
        id:"patin",
        titulo:"Patín Artístico",
        icono:"🩰"
    },

    {
        id:"otros",
        titulo:"Otros",
        icono:"💅"
    },

    {
        id:"trajes",
        titulo:"Trajes",
        icono:"🎭"
    },

    {
        id:"festival",
        titulo:"Festival",
        icono:"✨"
    }

];

function Categorias(){

    const [categoriaActiva,setCategoriaActiva]=useState("patin");

    return(

        <section className="categorias">

            <span>

                CREACIONES

            </span>

            <h2>

                Elegí una colección

            </h2>

            <div className="cards">

                {

                    categorias.map((categoria)=>(

                        <div

                            key={categoria.id}

                            className={
                                categoriaActiva===categoria.id
                                ?
                                "card activa"
                                :
                                "card"
                            }

                            onClick={()=>setCategoriaActiva(categoria.id)}

                        >

                            <div className="emoji">

                                {categoria.icono}

                            </div>

                            <h3>

                                {categoria.titulo}

                            </h3>

                            <p>

                                Ver colección →

                            </p>

                        </div>

                    ))

                }

            </div>

            <Galeria categoria={categoriaActiva}/>

        </section>

    )

}

export default Categorias;