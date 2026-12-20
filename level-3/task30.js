
let screen = document.getElementById("screen");


// Add Value Function
function addValue(value) {

    screen.value += value;

}


// Clear Screen Function
function clearScreen() {

    screen.value = "";

}


// Calculate Function
function calculate() {

    try {

        if (screen.value === "") {
            return;
        }

        screen.value = eval(screen.value);

    }
    catch (error) {

        screen.value = "Error";

    }

}
