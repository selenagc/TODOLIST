const addBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");
const taskTitle = document.getElementById("task-title");
const taskDesc = document.getElementById("task-desc");

document.addEventListener("DOMContentLoaded", loadTasks);

addBtn.addEventListener("click", () => {
  if (taskTitle.value.trim() === "") {
    alert("Debes escribir un título para la tarea");
    return;
  }

  const task = {
    title: taskTitle.value,
    desc: taskDesc.value,
    done: false
  };

  addTaskToDOM(task);
  saveTask(task);
  taskTitle.value = "";
  taskDesc.value = "";
});

function addTaskToDOM(task) {
  const li = document.createElement("li");
  li.dataset.title = task.title;
  li.dataset.desc = task.desc;
  li.dataset.done = task.done;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  checkbox.onchange = () => {
    task.done = checkbox.checked;
    li.dataset.done = task.done;
    span.style.textDecoration = task.done ? "line-through" : "none";
    updateTasks();
  };

  const span = document.createElement("span");
  span.textContent = task.title;
  if (task.done) {
    span.style.textDecoration = "line-through";
  }

  const actions = document.createElement("div");
  actions.classList.add("actions");

  const btnView = document.createElement("button");
  btnView.textContent = "See";
  btnView.classList.add("btn", "btn-view");
  btnView.onclick = () => {
    alert(`Título: ${li.dataset.title}\nDescripción: ${li.dataset.desc || "Sin descripción"}`);
  };

  const btnEdit = document.createElement("button");
  btnEdit.textContent = "Edit";
  btnEdit.classList.add("btn", "btn-edit");
  btnEdit.onclick = () => {
    const newTitle = prompt("Editar título:", li.dataset.title);
    const newDesc = prompt("Editar descripción:", li.dataset.desc);

    if (newTitle !== null && newTitle.trim() !== "") {
      li.dataset.title = newTitle;
      span.textContent = newTitle;
    }
    if (newDesc !== null) {
      li.dataset.desc = newDesc;
    }

    updateTasks();
  };

  const btnDelete = document.createElement("button");
  btnDelete.textContent = "Remove";
  btnDelete.classList.add("btn", "btn-delete");
  btnDelete.onclick = () => {
    li.remove();
    deleteTask(li.dataset.title);
  };

  actions.appendChild(btnView);
  actions.appendChild(btnEdit);
  actions.appendChild(btnDelete);

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(actions);
  taskList.appendChild(li);
}

function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => addTaskToDOM(task));
}

function updateTasks() {
  const tasks = [];
  document.querySelectorAll("#task-list li").forEach(li => {
    tasks.push({ 
      title: li.dataset.title, 
      desc: li.dataset.desc, 
      done: li.dataset.done === "true" 
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function deleteTask(title) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(task => task.title !== title);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
