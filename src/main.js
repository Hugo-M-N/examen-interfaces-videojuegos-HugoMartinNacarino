import { getJuegosPorPlataforma } from "./services/getJuegosPorPlataformaService.js";

let btnId = document.getElementById("btn-id");
let btnPlataforma = document.getElementById("btn-plataforma");
let btnIdValoracion = document.getElementById("btn-id-valoracion");
let salida = document.getElementById("salida");

function getJuegosByPlataforma(plataforma){
    salida.innerHTML = "";
    getJuegosPorPlataforma(plataforma).then((juegos)=> {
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
    });
}

btnId.addEventListener("click", ()=>{
    let id = prompt("Introduce un ID");
});

btnPlataforma.addEventListener("click", ()=>{
    let plataforma = prompt("Introduce una plataforma");
    getJuegosByPlataforma(plataforma);
});

btnIdValoracion.addEventListener("click", ()=>{
    let id = prompt("Introduce un ID");
});