

let modeBtn = document.getElementById("modeBtn");

let isDark = false;

function changeMode() {

    if (isDark === false) {

        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
        document.body.style.transition = "all 0.5s ease-in-out";

        modeBtn.innerText = "Light Mode";

        isDark = true;

    }
    else {

        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
        document.body.style.transition = "all 0.5s ease-in-out ";

        modeBtn.innerText = "Dark Mode";

        isDark = false;

    }

}