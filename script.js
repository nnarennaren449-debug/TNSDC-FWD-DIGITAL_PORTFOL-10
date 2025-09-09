// Function to change the background color of the body

function changeBackgroundColor() {

    const colors = ['#ffcccc', '#ccffcc', '#ccccff', '#ffffcc', '#ccffff'];

    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    document.body.style.backgroundColor = randomColor;

}