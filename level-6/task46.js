

let students = [
    "Ali",
    "Ahmed",
    "Shayan",
    "Hassan",
    "Usman",
    "Bilal",
    "Hamza",
    "Zain",
    "Saad",
    "Abdullah"
];

let marks = [85, 72, 95, 45, 60, 38, 90, 55, 78, 30];

let totalMarks = 100;

let highestMarks = marks[0];
let lowestMarks = marks[0];

let passStudents = 0;
let failStudents = 0;

for (let i = 0; i < students.length; i++) {

    let percentage = (marks[i] / totalMarks) * 100;

    let grade;

    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 50) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    let result;

    if (percentage >= 40) {
        result = "Pass";
        passStudents++;
    }
    else {
        result = "Fail";
        failStudents++;
    }

    if (marks[i] > highestMarks) {
        highestMarks = marks[i];
    }

    if (marks[i] < lowestMarks) {
        lowestMarks = marks[i];
    }

    console.log("Student Name:", students[i]);
    console.log("Marks:", marks[i]);
    console.log("Percentage:", percentage + "%");
    console.log("Grade:", grade);
    console.log("Result:", result);

}


console.log("Highest Marks:", highestMarks);
console.log("Lowest Marks:", lowestMarks);
console.log("Total Pass Students:", passStudents);
console.log("Total Fail Students:", failStudents);
console.log("Total Students:", students.length);