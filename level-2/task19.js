

let secretNumber = 7;

let userNumber = +prompt("Guess the secret number:");

if (userNumber === secretNumber) {
    console.log("Congratulations!");
}
else if (userNumber < secretNumber) {
    console.log("Too Low");
}
else {
    console.log("Too High");
}