let tasks = [];

let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let emptyMessage = document.getElementById("emptyMessage");

function renderTasks(){

    taskList.innerHTML = "";

    if(tasks.length === 0){
        emptyMessage.style.display = "block";
    }else{
        emptyMessage.style.display = "none";
    }

    tasks.forEach(function(task, index){

        let li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML =
        task.text +
        " <button class='deleteBtn' data-index='"+index+"'>Delete</button>";

        li.setAttribute("data-index", index);

        taskList.appendChild(li);

    });

}

addBtn.addEventListener("click", function(){

    let text = taskInput.value;

    if(text === ""){
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    taskInput.value = "";

    setTimeout(function(){
        renderTasks();
    },1000);

});

taskList.addEventListener("click", function(event){

    let index = event.target.getAttribute("data-index");

    if(event.target.classList.contains("deleteBtn")){

        tasks.splice(index,1);
        renderTasks();

    }else if(event.target.tagName === "LI"){

        tasks[index].completed = !tasks[index].completed;
        renderTasks();

    }

});

renderTasks();


// 1. It uses an array called tasks to store all task data.

// 2. It updates the screen after the array changes.

// 3. Event delegation uses one event listener on the <ul> instead of many listeners. It is faster and cleaner.

// 4. The screen changes but the real data does not update, so it becomes wrong.