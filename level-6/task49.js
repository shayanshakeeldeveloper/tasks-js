let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

function addTask() {

    let task = taskInput.value.trim();

    // Empty input check
    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item
    let li = document.createElement("li");

    // Add task text
    li.textContent = task;

    // Complete task on click
    li.onclick = function () {
        li.style.textDecoration = "line-through";
    };

    // Create delete button
    let deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";

    // Delete task
    deleteBtn.onclick = function (event) {
        event.stopPropagation();
        li.remove();
    };

    // Add delete button to list item
    li.appendChild(deleteBtn);

    // Add task to list
    taskList.appendChild(li);

    // Clear input field
    taskInput.value = "";
}