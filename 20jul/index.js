const inputbox = document.getElementById("input");
const addtask = document.getElementById("button");
const list = document.getElementById("ul");

let todo = JSON.parse(localStorage.getItem("todo")) || [];

function saveTodo() {
    localStorage.setItem("todo", JSON.stringify(todo));
}

function addTask() {
    const task = inputbox.value.trim();

    if (task === "") {
        return;
    }

    todo.push(task);
    saveTodo();
    renderTodo();
    inputbox.value = "";
}

function createTool(item, index) {
    const li = document.createElement("li");

    li.innerText = item + " ";

    const editbtn = document.createElement("button");
    editbtn.innerText = "Edit";

    editbtn.addEventListener("click", function () {
        const newTask = prompt("Edit your task:", todo[index]);

        if (newTask !== null && newTask.trim() !== "") {
            todo[index] = newTask.trim();
            saveTodo();
            renderTodo();
        }
    });

    const deletebtn = document.createElement("button");
    deletebtn.innerText = "Delete";

    deletebtn.addEventListener("click", function () {
        todo.splice(index, 1);
        saveTodo();
        renderTodo();
    });

    li.appendChild(editbtn);
    li.appendChild(deletebtn);

    return li;
}

function renderTodo() {
    list.innerHTML = "";

    todo.forEach((item, index) => {
        const li = createTool(item, index);
        list.appendChild(li);
    });
}

addtask.addEventListener("click", addTask);

inputbox.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

renderTodo();