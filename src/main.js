import { getJuego } from "./services/getJuegoService.js";
import { getValoracion } from "./services/getValoracionService.js";
import { getJuegosPorPlataforma } from "./services/getJuegosPorPlataformaService.js";

let btnId = document.getElementById("btn-id");
let btnPlataforma = document.getElementById("btn-plataforma");
let btnIdValoracion = document.getElementById("btn-id-valoracion");
let salida = document.getElementById("salida");


function getJuegoById(id){
    salida.innerHTML = "";
    getJuego(id).then((juego)=>{
        let tmp = document.createElement("P");
        tmp.textContent= `Id: ${juego.id} Título: ${juego.titulo} Plataforma: ${juego.plataforma}`;
        salida.appendChild(tmp);
    }).catch((error)=>{
        salida.textContent = error;
    });
}

function getValoracionById(id){
    salida.innerHTML = "";
    Promise.all([getJuego(id),getValoracion(id)])
    .then(([juego,valoracion])=>{
        let tmp = document.createElement("P");
        tmp.innerText = `${juego.titulo} (${juego.plataforma})
        valoracion: ${valoracion}/10`;
        salida.appendChild(tmp);
    }).catch((error)=>{
        salida.textContent = error;
    });
}

async function getJuegosByPlataforma(plataforma){
    salida.innerHTML = "";
    let juegos = await getJuegosPorPlataforma(plataforma)
        if(juegos.length == 0){
            salida.innerText = "No hay juegos para esa plataforma";
            return;
        }
        let tmp = document.createElement("UL");
        for(let i = 0; i< juegos.length; i++){
            let li = document.createElement("LI");
            li.innerText = `[${(i+1)}] ${juegos[i].titulo} (${juegos[i].plataforma})`;
            tmp.appendChild(li);
        }

        salida.appendChild(tmp);
}

btnId.addEventListener("click", ()=>{
    let id = Number(prompt("Introduce un ID"));
    getJuegoById(id);
});

btnPlataforma.addEventListener("click", ()=>{
    let plataforma = prompt("Introduce una plataforma");
    getJuegosByPlataforma(plataforma);
});

btnIdValoracion.addEventListener("click", ()=>{
    let id = Number(prompt("Introduce un ID"));
    getValoracionById(id);
});