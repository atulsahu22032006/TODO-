let input = document.getElementById("task-input");
let addBtn = document.getElementById("add-task");
let list = document.getElementById("todos-list");
let itemsLeft = document.getElementById("items-left");
let emptyState = document.querySelector(".empty-state");
let filters = document.querySelectorAll(".filter");
let clearBtn = document.getElementById("clear-completed");

/* FIX INPUT ID ISSUE */
if (!input) {
    input = document.querySelector(".todo-input input");
}

/* LOAD FROM LOCAL STORAGE */
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/* SAVE TO LOCAL STORAGE */
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* CURRENT FILTER */
let currentFilter = "all";

/* ADD TASK */
addBtn.addEventListener("click", function () {
    let text = input.value.trim();

    if (text === "") return;

    tasks.push({
        text: text,
        completed: false
    });

    input.value = "";
    saveTasks();
    updateUI();
});

/* ENTER KEY SUPPORT */
input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addBtn.click();
    }
});

/* UPDATE UI */
function updateUI() {
    list.innerHTML = "";

    let filteredTasks = getFilteredTasks();

    filteredTasks.forEach((task, index) => {
        let li = document.createElement("li");

        if (task.completed) {
            li.style.textDecoration = "line-through";
            li.style.opacity = "0.6";
        }

        li.innerHTML = `
            <span>${task.text}</span>
            <button class="delete">Delete</button>
        `;

        /* TOGGLE COMPLETE */
        li.addEventListener("click", function (e) {
            if (e.target.classList.contains("delete")) return;

            task.completed = !task.completed;
            saveTasks();
            updateUI();
        });

        /* DELETE TASK */
        li.querySelector(".delete").addEventListener("click", function () {
            tasks = tasks.filter(t => t !== task);

            saveTasks();
            updateUI();
        });

        list.appendChild(li);
    });

    /* ITEMS LEFT */
    let activeCount = tasks.filter(t => !t.completed).length;
    itemsLeft.textContent = `${activeCount} items left`;

    /* EMPTY STATE */
    if (tasks.length === 0) {
        emptyState.style.display = "block";
    } else {
        emptyState.style.display = "none";
    }
}

/* FILTERS */
filters.forEach(filter => {
    filter.addEventListener("click", function () {

        filters.forEach(f => f.classList.remove("active"));
        this.classList.add("active");

        currentFilter = this.dataset.filter;
        updateUI();
    });
});

/* GET FILTERED TASKS */
function getFilteredTasks() {
    if (currentFilter === "active") {
        return tasks.filter(t => !t.completed);
    }
    if (currentFilter === "completed") {
        return tasks.filter(t => t.completed);
    }
    return tasks;
}

/* CLEAR COMPLETED */
clearBtn.addEventListener("click", function () {
    tasks = tasks.filter(t => !t.completed);

    saveTasks();
    updateUI();
});

/* INITIAL LOAD */
updateUI();