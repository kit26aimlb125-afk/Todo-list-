// Get HTML Elements
const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskPriority = document.getElementById("taskPriority");
const addTaskButton = document.getElementById("addTaskButton");

const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const remainingTasks = document.getElementById("remainingTasks");
const clearCompleted = document.getElementById("clearCompleted");

const filterButtons = document.querySelectorAll(".filter-btn");


// Load Tasks from LocalStorage
let tasks = [];

try {
    tasks = JSON.parse(localStorage.getItem("smartTasks")) || [];
} catch (error) {
    tasks = [];
}

let currentFilter = "all";


// Save Tasks
function saveTasks() {
    localStorage.setItem("smartTasks", JSON.stringify(tasks));
}


// Add New Task
function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter your task!");
        taskInput.focus();
        return;
    }

    const task = {
        id: Date.now(),
        text: text,
        date: taskDate.value,
        priority: taskPriority.value,
        completed: false
    };

    tasks.push(task);

    saveTasks();

    displayTasks();

    taskInput.value = "";
    taskDate.value = "";
    taskPriority.value = "High";

    taskInput.focus();
}


// Display Tasks
function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");

        // Checkbox
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {

            task.completed = checkbox.checked;

            saveTasks();
            displayTasks();

        });


        // Task Text
        const span = document.createElement("span");

        span.className = "task-text";
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }


        // Task Details
        const details = document.createElement("div");

        details.className = "task-details";

        // Date
        const date = document.createElement("span");

        date.textContent = task.date
            ? "Due: " + task.date
            : "No due date";


        // Priority
        const priority = document.createElement("span");

        priority.textContent = task.priority;
        priority.className = "priority " + task.priority;


        details.appendChild(date);
        details.appendChild(priority);


        // Delete Button
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {

            tasks = tasks.filter(item => item.id !== task.id);

            saveTasks();
            displayTasks();

        });


        // Add Elements
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(details);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });


    // Update Statistics
    updateStatistics();

}


// Update Statistics
function updateStatistics() {

    const completed = tasks.filter(task => task.completed).length;

    const pending = tasks.length - completed;

    totalTasks.textContent = tasks.length;

    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;

    remainingTasks.textContent = "Tasks remaining: " + pending;

}


// Filter Tasks
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        displayTasks();

    });

});


// Clear Completed Tasks
clearCompleted.addEventListener("click", function() {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();

    displayTasks();

});


// Add Task Button
addTaskButton.addEventListener("click", addTask);


// Add Task Using Enter Key
taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});


// Display Saved Tasks When Page Loads
displayTasks();