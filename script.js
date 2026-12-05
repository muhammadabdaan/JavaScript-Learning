const title = document.getElementById("title");
const button = document.getElementById("btn");

button.addEventListener("click" , function () {
    // alert("you click the button");
    console.log("you click the button");
    title.textContent = "Button was clicked";
    button.textContent = "you click me";
    changeColor(); 
});

function changeColor() {
    title.style.color = "red";
    button.style.backgroundColor = "blue";
}
