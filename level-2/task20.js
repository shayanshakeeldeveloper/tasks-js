

let units = +prompt("Enter electricity units:");

let bill = 0;

if (units <= 100) {
    bill = units * 10;
} else if (units <= 200) {
    bill = units * 15;
} else {
    bill = units * 20;
}

console.log(`Total Electricity Bill: Rs. ${bill}`);