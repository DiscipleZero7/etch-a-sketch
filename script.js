function randomNumber() {
    return Math.floor(Math.random() * 255);
}

function makeGrid(size) {
    
    // Event handler for changing grid size
    const gridButton = document.querySelector(".grid-button");
    gridButton.addEventListener("click", gridSize);

    // Creates grid and appends it to the DOM
    const parentContainer = document.querySelector(".container");

    for (let i = 0; i < size; i++) {
        const gridCol= document.createElement("div");
        gridCol.classList.add("grid-col");
        parentContainer.appendChild(gridCol);

        for (let k = 0; k < size; k++) {
            let opacity = 0.1;
            const gridSquare = document.createElement("div");
            gridSquare.classList.add("grid-square");

            gridSquare.addEventListener("mouseover", () => {
                
                //Switch between plain color and random color
                //gridSquare.style.backgroundColor = "black";
                gridSquare.style.backgroundColor = `rgb(${randomNumber()}, ${randomNumber()}, ${randomNumber()})`;
                

                // Control rate of opacity increase
                gridSquare.style.opacity = opacity;
                if (opacity < 1) {
                    opacity += 0.1;
                }
            })

            gridCol.appendChild(gridSquare);
        }
    }
}

function gridSize() {
    const newGridSize = prompt("Enter a number between 1 and 100");
    const parentContainer = document.querySelector(".container");

    if (newGridSize < 1 || newGridSize > 100) {
        alert("Invalid grid size.");
    } else {
        parentContainer.innerHTML = "";
        makeGrid(newGridSize)
    }
}

makeGrid(16);