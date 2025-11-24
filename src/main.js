import { getValoracion } from "./services/getValoracionService.js";

let btnId = document.getElementById("btn-id");
let btnPlataforma = document.getElementById("btn-plataforma");
let btnIdValoracion = document.getElementById("btn-id-valoracion");
let salida = document.getElementById("salida");

function getValoracionById(id){
    salida.innerHTML = "";
    getValoracion(id).then((valoracion)=>{
        let tmp = document.createElement("P");
        tmp.innerText = `valoracion: ${valoracion}/10`;
        salida.appendChild(tmp);
    }).catch((error)=>{
        salida.textContent = error;
    });
}

btnId.addEventListener("click", ()=>{
    let id = prompt("Introduce un ID");
});

btnPlataforma.addEventListener("click", ()=>{
    let plataforma = prompt("Introduce una plataforma");
});

btnIdValoracion.addEventListener("click", ()=>{
    let id = Number(prompt("Introduce un ID"));
    getValoracionById(id);
});