const container = document.querySelector("#container");
const button = document.querySelector("#btn");
let n = 4;

createGrid(n);

button.addEventListener('click', () => {
    n = prompt("Enter your grid size: ");
    createGrid(n);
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
            //square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
            square.style.backgroundColor = `black`;
        });

        square.addEventListener("mouseleave", () => {});
    });
}





