let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priority");
const deadlineInput = document.getElementById("deadline");
const taskList = document.getElementById("taskList");
const filterInput = document.getElementById("filter");

// Save tasks in browser
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add a new task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = taskInput.value.trim();

    if (!name) return;

    tasks.push({
        id: Date.now(),
        name: name,
        priority: priorityInput.value,
        deadline: deadlineInput.value,
        completed: false
    });

    saveTasks();
    taskForm.reset();
    priorityInput.value = "Medium";
    displayTasks();
});

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    const filter = filterInput.value;

    const filteredTasks = tasks.filter(task => {
        if (filter === "Completed") return task.completed;
        if (filter === "Pending") return !task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        const item = document.createElement("div");
        item.className = "task-item";

        if (task.completed) {
            item.classList.add("completed-task");
        }

        const info = document.createElement("div");
        info.className = "task-info";

        const name = document.createElement("div");
        name.className = "task-name";
        name.textContent = task.name;

        const meta = document.createElement("div");
        meta.className = "task-meta";

        const badge = document.createElement("span");
        badge.className = "priority " + task.priority;
        badge.textContent = task.priority + " Priority";

        const date = document.createElement("span");
        date.textContent = task.deadline
            ? "Deadline: " + task.deadline
            : "No deadline";

        meta.append(badge, date);
        info.append(name, meta);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeBtn = document.createElement("button");
        completeBtn.className = "complete-btn";
        completeBtn.textContent = task.completed ? "Undo" : "Complete";

        completeBtn.addEventListener("click", function() {
            const selectedTask = tasks.find(t => t.id === task.id);
            selectedTask.completed = !selectedTask.completed;
            saveTasks();
            displayTasks();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            displayTasks();
        });

        actions.append(completeBtn, deleteBtn);
        item.append(info, actions);
        taskList.appendChild(item);
    });

    document.getElementById("emptyMessage").style.display =
        filteredTasks.length === 0 ? "block" : "none";

    updateDashboard();
}

// Update dashboard statistics
function updateDashboard() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;

    document.getElementById("progressPercent").textContent =
        percentage + "%";

    document.getElementById("progressBar").style.width =
        percentage + "%";
}

// Filter tasks
filterInput.addEventListener("change", displayTasks);

// Today's date
document.getElementById("todayDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

// Initial display
displayTasks();