

let num1 = +prompt("Enter first number:");
let num2 = +prompt("Enter second number:");
let num3 = +prompt("Enter third number:");


if (num1 >= num2 && num1 >= num3) {
    console.log("Largest number is: " + num1);
} else if (num2 >= num1 && num2 >= num3) {
    console.log("Largest number is: " + num2);
} else {
    console.log("Largest number is: " + num3);
}