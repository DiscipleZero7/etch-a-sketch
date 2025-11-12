function makeGrid(size) {
    const parentContainer = document.querySelector(".container");

    for (let i = 0; i < size; i++) {
        const gridSquare = document.createElement("div");
        gridSquare.classList.add("grid-col");
        parentContainer.appendChild(gridSquare);

        for (let k = 0; k < size; k++) {
            const test = document.createElement("div");
            test.classList.add("grid-square");
            gridSquare.appendChild(test);
        }
    }
}

makeGrid(16);