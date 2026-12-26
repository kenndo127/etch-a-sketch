const container = document.querySelector("#container");
const button = document.querySelector("#btn");
let gridSize = 4;

createGrid(gridSize);

button.addEventListener('click', () => {
    gridSize = Number(prompt("Enter your grid size: "));

    if(gridSize >= 1 && gridSize <= 100 && Number.isInteger(gridSize)){
        createGrid(gridSize);
    } else {
        alert("Enter a valid number between 1 and 100");
    }

});

function createGrid(n){
    container.replaceChildren();

    for(i = 1; i <= (n * n); i++){
        let div = document.createElement("div");
        div.classList.add("square");

        div.style.width = `${500 / n}px`;
        div.style.height = `${500 / n}px`;

        container.appendChild(div);
    }

    colorSquares();
}

function colorSquares(){
    let squares = document.querySelectorAll(".square");
    squares.forEach((square) => {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);

        square.addEventListener("mouseenter", () => {
            square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
        });

        square.addEventListener("mouseleave", () => {});
    });
}





