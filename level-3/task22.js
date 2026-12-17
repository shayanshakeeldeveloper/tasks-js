

let usernameInput = document.getElementById("inputField");
let h1 = document.getElementById("output");
let button = document.getElementById("button");

function username() {
    h1.textContent = "Hi, " + usernameInput.value + "!";
    button.style.display = "none";
    usernameInput.style.display = "none";
}