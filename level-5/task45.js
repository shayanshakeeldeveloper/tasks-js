let numbers = [10, 20, 10, 30, 20, 40, 50, 30];

let uniqueNumbers = [];

for (let i = 0; i < numbers.length; i++) {

    let isDuplicate = false;

    for (let j = 0; j < uniqueNumbers.length; j++) {

        if (numbers[i] === uniqueNumbers[j]) {
            isDuplicate = true;
            break;
        }

    }

    if (!isDuplicate) {
        uniqueNumbers.push(numbers[i]);
    }

}

console.log("Original Array:", numbers);
console.log("Unique Array:", uniqueNumbers);