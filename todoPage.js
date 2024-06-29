//Obteniendo el elemento de la pagina
let todosArray = [
  {
    text: "Este es el primer todo",
    id: 1,
  },
];

let page = document.getElementById("main-section");

//---------- >>> Aqui estoy creando la pagina todopage
function createTodoPage() {
  page.innerHTML = "";
  todosArray.forEach((todo) => createTodo(todo));
  createTaskButton();
}

// ##### Creador de todos
function createTodo(todo) {
  const container = document.createElement("article");
  container.setAttribute("id", todo.id);

  const label = document.createElement("label");
  label.innerText = todo.text;
  label.classList.add("task-label");

  const todoInput = document.createElement("input");
  todoInput.type = "checkbox";
  todoInput.setAttribute("id", `todo${1}`);

  const closeButton = document.createElement("button");
  closeButton.innerText = "x";
  closeButton.setAttribute("id", todo.id);
  closeButton.addEventListener("click", (event) => {
    console.log("Eliminando Todo", parseInt(event.target.id));
    let indexObjective = parseInt(event.target.id);
    todosArray.splice(indexObjective - 1, 1);
    createTodoPage();
  });

  label.appendChild(todoInput);

  container.appendChild(label);
  container.appendChild(closeButton);
  page.appendChild(container);
}

// ##### Creador del boton de anadir todos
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

// ######## presentación de la creacion de todos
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
    let indexTodo = todosArray.length + 1;
    const newTodo = {
      text: inputValue,
      id: indexTodo,
    };
    todosArray.push(newTodo);
    createTodoPage();
  });

  let todoBox = document.createElement("article");
  todoBox.appendChild(label);
  todoBox.appendChild(buttonInput);

  let main = document.getElementById("main-section");
  main.appendChild(todoBox);
}
