import { juegos } from "../../public/data/info.js";

export async function getJuegosPorPlataforma(plataforma) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let filtrados = [];
            filtrados = juegos.filter((e) => e.plataforma.toLowerCase() === plataforma.toLowerCase());
            resolve(filtrados);
        },1000);
    });
}