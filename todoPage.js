//Obteniendo el elemento de la pagina
let page = document.getElementById("main-section");

function createTodoPage() {
  createTodo();
  createTaskButton();
}

function createTodo() {
  const label = document.createElement("label");
  label.innerText = "este es el label ";
  label.classList.add("task-label");

  const todoInput = document.createElement("input");
  todoInput.type = "checkbox";
  todoInput.setAttribute("id", `todo${1}`);
  label.appendChild(todoInput);

  page.appendChild(label);
}

function createTaskButton() {
  let createTask = document.createElement("buttton");
  createTask.setAttribute("id", "create-task");
  createTask.innerText = "+";
  createTask.addEventListener("click", () => {
    console.log("Creando task");
    createNewTask();
  });

  page.appendChild(createTask);
}

function createNewTask() {
  const label = document.createElement("label");
  label.innerText = "Add text for the new Todo: ";

  const todoInput = document.createElement("input");
  todoInput.setAttribute("id", "todoInput");
  label.appendChild(todoInput);

  const buttonInput = document.createElement("button");
  buttonInput.innerText = "Create";

  buttonInput.addEventListener("click", () => {
    const inputValue = document.getElementById("todoInput").value;
    if (inputValue !== null && inputValue !== "") {
    }
    console.log("Estas creando un todo: ", inputValue);
  });

  let todoBox = document.createElement("article");
  todoBox.appendChild(label);
  todoBox.appendChild(buttonInput);

  let main = document.getElementById("main-section");
  main.appendChild(todoBox);
}
