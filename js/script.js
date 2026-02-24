const numero = document.getElementById("numero");
const btn = document.getElementById("btn");
const emoji = ['😜', '😒', '😁', '😉', '😍'];
const btnJogo = document.getElementById("btnJogo");
const jogo = document.getElementById("jogo");
const jogos = ["Minecraft", "Roblox", "The Sims", "Heartopia", "Bus Simulator"];


numero.style.fontSize = "100px";

btn.addEventListener("click", ()=>{
    numero.textContent = emoji[Math.floor(Math.random()*5)];
    clearInterval(auto);
});

const auto = setInterval(() => {
    numero.textContent = emoji[Math.floor(Math.random()*5)];
}, 2000);

btnJogo.addEventListener("click", ()=> {
    jogo.textContent = jogos[2];
})


const btnSort = document.getElementById("btnSort");

btnSort.addEventListener("click", ()=> {
    const obj = document.createElement("div");

    obj.style.width = "150px";
    obj.style.height = "150px";
    obj.style.backgroundColor = "blue";
    obj.style.position = "absolute";
    obj.style.left = "100px";

    let x = Math.random()*window.innerWidth - 5;
    let y = Math.random()*window.innerHeight - 5;

    obj.style.left = x + "px";
    obj.style.top = y + "px";

    document.body.appendChild(obj);
})