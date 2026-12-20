
function countCharacters() {

    let text = document.getElementById("textInput").value;

    let remaining = 100 - text.length;

    document.getElementById("counter").innerText = remaining;

}
