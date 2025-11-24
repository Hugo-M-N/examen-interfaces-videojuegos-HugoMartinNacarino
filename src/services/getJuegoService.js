import { juegos } from "../../public/data/info.js";

export async function getJuego(id) {
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            let juego = juegos.find((e) => e.id=== id);
            if(juego!=null) resolve(juego);
            else reject(`El juego con id: ${id} no existe.`);
        },800);
    });
}