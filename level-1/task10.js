

let computerMarks = +prompt("Enter computer marks: ");
let englishMarks = +prompt("Enter english marks: ");
let urduMarks = +prompt("Enter urdu marks: ");
let mathsMarks = +prompt("Enter maths marks: ");
let scienceMarks = +prompt("Enter science marks: ");

let totalMarks = computerMarks + englishMarks + urduMarks + mathsMarks + scienceMarks;

let percentage = (totalMarks / 500) * 100;

console.log(`Total marks: ${totalMarks}`);
console.log(`Percentage: ${percentage}%`);