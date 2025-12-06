function createGrid(numDivs) {
    let contWidth = container.clientWidth;
    let pixelWidth = contWidth/numDivs;

    let i = 0;
    for ( i; i < numDivs*numDivs; i++) {
        const singleDiv = document.createElement("div");
        singleDiv.style.width = `${pixelWidth}px`;
        singleDiv.style.height = `${pixelWidth}px`;
        singleDiv.style.boxSizing = "border-box";
        singleDiv.classList = "pixel";
        container.appendChild(singleDiv);
    }
    
    const pixelsDiv = document.querySelectorAll(".pixel");
    pixelsDiv.forEach(pixelDiv => { pixelDiv.addEventListener('mouseover', 
        () => pixelDiv.style.backgroundColor = "black")});

    rainbowButton.addEventListener('click', 
        function() { 
            pixelsDiv.forEach(pixelDiv => 
                { pixelDiv.addEventListener('mouseover', 
                    function() {
                        const r = Math.floor(Math.random() * 256);
                        const g = Math.floor(Math.random() * 256);
                        const b = Math.floor(Math.random() * 256);
                        pixelDiv.style.backgroundColor = "rgb(" + r + "," + g + "," + b + ")";
                    })
                });
        }
    );
    grayscaleButton.addEventListener('click',
        function() {
            pixelsDiv.forEach(pixelDiv =>
            {
                pixelDiv.addEventListener('mouseover', 
                    function() {
                        pixelDiv.style.opacity = (+pixelDiv.style.opacity <= 0.9) ? 
                            +pixelDiv.style.opacity + 0.1 : +pixelDiv.style.opacity - 0.1;
                    }
                )
            }
            );
        });
}

function chooseGrid() {
    let input = parseInt(prompt("Choose the number of grids(fe 64x64) up to a 100"));
    container.replaceChildren();
    createGrid(input);
}

 

const container = document.querySelector(".container");
const resetButton = document.querySelector("#resetButton");
const rainbowButton = document.querySelector('#rainbowButton');
const grayscaleButton = document.querySelector('#grayscaleButton');
resetButton.addEventListener('click', chooseGrid);
let numDivs = 20;
createGrid(numDivs);






