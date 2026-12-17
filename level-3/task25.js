

let fontSize = 18;

function increaseFontSize() {
  
    fontSize += 1;
    document.getElementById("text").style.fontSize = fontSize + "px";
 
}

function decreaseFontSize() {

    fontSize -= 1;
    document.getElementById("text").style.fontSize = fontSize + "px";

}