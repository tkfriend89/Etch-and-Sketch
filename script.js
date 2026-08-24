    // 1. Select the button element from the DOM
const button = document.getElementById("myButton");
const container = document.getElementById("my-container");



button.addEventListener("click", function() {

    let userInput = prompt("Number of Grids required?");
    
    let numberOfGrids = Number(userInput);

    container.innerHTML="";

    for ( let i = 0; i < numberOfGrids;i++){
    const newElement = document.createElement("div");



    newElement.style.width = '200px';
    newElement.style.height = '200px';
    newElement.style.marginTop = '20px';

    container.append(newElement);

    newElement.addEventListener('mouseenter', () => {
    newElement.style.backgroundColor = 'black';
});
    }

})

