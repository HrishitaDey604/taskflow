// ---------------- SELECT ELEMENTS ----------------
const form = document.querySelector(".input-area");
const input = document.getElementById("task-input");

const todoColumn = document.querySelector("#todo .task-list");
const inProgressColumn = document.querySelector("#in-progress .task-list");
const doneColumn = document.querySelector("#done .task-list");

const emptyImage = document.querySelector(".empty-image");

const progressBar = document.getElementById("progress");
const numbers = document.getElementById("numbers");

// ---------------- LOCAL STORAGE ----------------
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// ---------------- ADD TASK ----------------
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const taskText = input.value.trim();
    if (taskText === "") return;

    createTask(taskText, "todo");
    saveTasks();

    input.value = "";
    updateProgress();
    checkEmpty();
});


// ---------------- CREATE TASK ----------------
function createTask(taskText, status) {

    const task = document.createElement("div");
    task.classList.add("task");

    task.innerHTML = `
        <span>${taskText}</span>
        <div class="task-buttons">
            <button class="move-btn">→</button>
            <button class="delete-btn">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    `;

    // Append based on status
    if (status === "todo") {
        todoColumn.appendChild(task);
    } 
    else if (status === "in-progress") {
        inProgressColumn.appendChild(task);
    } 
    else {
        doneColumn.appendChild(task);
    }
}


// ---------------- CLICK EVENTS ----------------
document.addEventListener("click", function (e) {

    // DELETE TASK
    if (e.target.closest(".delete-btn")) {
        const task = e.target.closest(".task");
        task.remove();

        saveTasks();
        updateProgress();
        checkEmpty();
    }

    // MOVE TASK FORWARD
    if (e.target.closest(".move-btn")) {
        const task = e.target.closest(".task");
        const parentColumn = task.closest(".column").id;

        if (parentColumn === "todo") {
            inProgressColumn.appendChild(task);
        } 
        else if (parentColumn === "in-progress") {
            doneColumn.appendChild(task);
        }

        saveTasks();
        updateProgress();
    }

});


// ---------------- SAVE TASKS ----------------
function saveTasks() {

    const allTasks = [];

    document.querySelectorAll(".task").forEach(task => {
        const text = task.querySelector("span").innerText;
        const status = task.closest(".column").id;

        allTasks.push({ text, status });
    });

    localStorage.setItem("tasks", JSON.stringify(allTasks));
}


// ---------------- LOAD TASKS ----------------
tasks.forEach(task => {
    createTask(task.text, task.status);
});


// ---------------- UPDATE PROGRESS ----------------
function updateProgress() {

    const allTasks = document.querySelectorAll(".task").length;
    const completedTasks = doneColumn.querySelectorAll(".task").length;

    numbers.textContent = `${completedTasks} / ${allTasks}`;

    const percent = allTasks === 0 ? 0 : (completedTasks / allTasks) * 100;
    progressBar.style.width = percent + "%";
}


// ---------------- EMPTY IMAGE ----------------
function checkEmpty() {

    const totalTasks = document.querySelectorAll(".task").length;

    if (totalTasks === 0) {
        emptyImage.style.display = "block";
    } else {
        emptyImage.style.display = "none";
    }
}


// ---------------- INITIAL CALL ----------------
updateProgress();
checkEmpty();