const container = document.querySelector(".container");
let numDivs = 43;
let contWidth = container.clientWidth;
let pixelWidth = contWidth/numDivs;

let i = 0;
for ( i; i < numDivs*numDivs; i++) {
    const singleDiv = document.createElement("div");
    singleDiv.style.width = `${pixelWidth}px`;
    singleDiv.style.height = `${pixelWidth}px`;
    singleDiv.style.boxSizing = "border-box";
    //singleDiv.style.border = "1px solid #e0e0e0";
    container.appendChild(singleDiv);

    singleDiv.addEventListener('mouseover', function() {
        singleDiv.classList.add("trail");
    });
    
}

