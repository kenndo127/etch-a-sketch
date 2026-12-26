const container = document.querySelector("#container");
let n = 4;

for(i = 1; i <= (n * n); i++){
    let div = document.createElement("div");
    div.setAttribute("id", "square");

    div.style.width = `${500 / n}px`;
    div.style.height = `${500 / n}px`;

    container.appendChild(div);
}

let squares = document.querySelectorAll("#square");

squares.forEach((square) => {

    square.addEventListener("mouseenter", () => {
        square.style.backgroundColor = "black";
    });

    square.addEventListener("mouseleave", () => {
        square.style.backgroundColor = "black";
    });

});




