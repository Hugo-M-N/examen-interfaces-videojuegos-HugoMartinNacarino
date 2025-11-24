import { getJuego } from "./services/getJuegoService.js";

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

btnId.addEventListener("click", ()=>{
    let id = Number(prompt("Introduce un ID"));
    getJuegoById(id);
});

btnPlataforma.addEventListener("click", ()=>{
    let plataforma = prompt("Introduce una plataforma");
});

btnIdValoracion.addEventListener("click", ()=>{
    let id = prompt("Introduce un ID");
});