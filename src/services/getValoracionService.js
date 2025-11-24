import { valoraciones } from "../../public/data/info.js";

export async function getValoracion(id) {
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            let valoracion = valoraciones.find((e) => e.id === id)?.puntuacion;
            if(valoracion!=null) resolve(valoracion);
            else reject(`La valoración del juego con id ${id} no existe`);
        },900);
    });
}