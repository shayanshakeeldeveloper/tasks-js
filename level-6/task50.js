
let students = [];

let studentName = document.getElementById("studentName");
let studentMarks = document.getElementById("studentMarks");
let studentList = document.getElementById("studentList");
let errorMessage = document.getElementById("errorMessage");


// Add Student Function
function addStudent() {

    let name = studentName.value.trim();
    let marks = studentMarks.value;

    // Empty fields validation
    if (name === "" || marks === "") {
        errorMessage.textContent = "Please fill all fields!";
        return;
    }

    // Marks validation
    let marksNumber = Number(marks);

    if (marksNumber < 0 || marksNumber > 100) {
        errorMessage.textContent = "Marks must be between 0 and 100!";
        return;
    }

    errorMessage.textContent = "";

    // Create student object
    let student = {
        name: name,
        marks: marksNumber
    };

    // Add student to array
    students.push(student);

    // Clear input fields
    studentName.value = "";
    studentMarks.value = "";

    // Update application
    displayStudents();
    updateStatistics();
}


// Calculate Grade Function
function calculateGrade(marks) {

    if (marks >= 90) {
        return "A+";
    }
    else if (marks >= 80) {
        return "A";
    }
    else if (marks >= 70) {
        return "B";
    }
    else if (marks >= 60) {
        return "C";
    }
    else if (marks >= 50) {
        return "D";
    }
    else {
        return "F";
    }
}


// Display Students Function
function displayStudents(list = students) {

    studentList.innerHTML = "";

    for (let i = 0; i < list.length; i++) {

        let grade = calculateGrade(list[i].marks);

        let status = list[i].marks >= 40 ? "Pass" : "Fail";

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${list[i].name}</td>
            <td>${list[i].marks}</td>
            <td>${grade}</td>
            <td>${status}</td>
            <td>
                <button onclick="deleteStudent(${students.indexOf(list[i])})">
                    Delete
                </button>
            </td>
        `;

        studentList.appendChild(row);
    }
}


// Update Statistics Function
function updateStatistics() {

    // Total Students
    document.getElementById("totalStudents").textContent =
        students.length;

    // Empty array check
    if (students.length === 0) {

        document.getElementById("highestMarks").textContent = 0;

        document.getElementById("lowestMarks").textContent = 0;

        document.getElementById("passStudents").textContent = 0;

        document.getElementById("failStudents").textContent = 0;

        return;
    }

    let highest = students[0].marks;
    let lowest = students[0].marks;

    let passCount = 0;
    let failCount = 0;

    // Find highest, lowest and pass/fail
    for (let i = 0; i < students.length; i++) {

        let marks = students[i].marks;

        if (marks > highest) {
            highest = marks;
        }

        if (marks < lowest) {
            lowest = marks;
        }

        if (marks >= 40) {
            passCount++;
        }
        else {
            failCount++;
        }
    }

    document.getElementById("highestMarks").textContent = highest;

    document.getElementById("lowestMarks").textContent = lowest;

    document.getElementById("passStudents").textContent = passCount;

    document.getElementById("failStudents").textContent = failCount;
}


// Search Student Function
function searchStudent() {

    let searchValue = document.getElementById("searchInput").value.toLowerCase();

    let filteredStudents = [];

    for (let i = 0; i < students.length; i++) {

        if (students[i].name.toLowerCase().includes(searchValue)) {

            filteredStudents.push(students[i]);
        }
    }

    displayStudents(filteredStudents);
}


// Delete Student Function
function deleteStudent(index) {

    students.splice(index, 1);

    displayStudents();
    updateStatistics();
}
