
const btnShape = document.getElementById('btn-shape');
const btnColor = document.getElementById('btn-color');
const box = document.getElementById('box');

btnShape.addEventListener('click', () => {
    box.classList.toggle('circle');
});

const colors = ['color-a', 'color-b', 'color-c'];
let currentColorIndex = 0; 

btnColor.addEventListener('click', () => {

    box.classList.remove(colors[currentColorIndex]);

    currentColorIndex = (currentColorIndex + 1) % colors.length;

    box.classList.add(colors[currentColorIndex]);
});