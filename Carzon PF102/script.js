let tasks = [];

let taskInput = document.getElementById("taskInput");
let addButton = document.getElementById("addButton");
let taskList = document.getElementById("taskList");
let emptyMessage = document.getElementById("emptyMessage");

addButton.addEventListener("click", function () {

    let text = taskInput.value;

    if (text === "") return;

    tasks.push({ text: text, completed: false });

    taskInput.value = "";

    renderTasks();
});

function renderTasks() {

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    tasks.forEach(function (task, index) {

        let li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.setAttribute("data-index", index);
        li.textContent = task.text;

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.setAttribute("data-index", index);

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

taskList.addEventListener("click", function (event) {

    let index = event.target.getAttribute("data-index");

    if (event.target.tagName === "BUTTON") {

        tasks.splice(index, 1);
        renderTasks();

    } else if (event.target.tagName === "LI") {

        tasks[index].completed = !tasks[index].completed;
        renderTasks();
    }

});