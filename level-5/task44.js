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
    "Abdullah",
    "Huzaifa",
    "Daniyal",
    "Ayan",
    "Talha",
    "Ibrahim",
    "Umar",
    "Farhan",
    "Areeb",
    "Rehan",
    "Salman",
    "Asad",
    "Fahad",
    "Rayan",
    "Taha",
    "Yousuf",
    "Kashif",
    "Muneeb",
    "Arham",
    "Sameer",
    "Ammar"
];

let userName = prompt("Enter your name:").toLowerCase();

let isStudentFound = false;

for (let i = 0; i < students.length; i++) {

    if (students[i].toLowerCase() === userName) {
        isStudentFound = true;
        break;
    }

}

if (isStudentFound) {
    console.log(`Welcome, ${userName}! You are a student.`);
} else {
    console.log(`Sorry, ${userName}. You are not a student.`);
}