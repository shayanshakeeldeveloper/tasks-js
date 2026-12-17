

let temperature = +prompt("Enter temperature:");


if (temperature > 40) {
    console.log("Very Hot");
}
else if (temperature >= 30) {
    console.log("Hot");
}
else if (temperature >= 20) {
    console.log("Normal");
}
else {
    console.log("Cold");
}