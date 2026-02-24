const btnSort = document.getElementById("btnSort");

btnSort.addEventListener("click", ()=> {
    const obj = document.createElement("div");

    obj.style.width = "150px";
    obj.style.height = "150px";
    obj.style.backgroundColor = "violet";
    obj.style.position = "absolute";
    obj.style.left = "100px";

    let x = Math.random()*window.innerWidth - 5;
    let y = Math.random()*window.innerHeight - 5;

    obj.style.left = x + "px";
    obj.style.top = y + "px";

    document.body.appendChild(obj);
})
