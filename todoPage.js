//Obteniendo el elemento de la pagina
let todosArray = [
  {
    text: "Este es el primer todo",
  },
];

let page = document.getElementById("main-section");

//---------- >>> Aqui estoy creando la pagina todopage
function createTodoPage() {
  page.innerHTML = "";
  todosArray.forEach((todoText) => createTodo(todoText.text));
  createTaskButton();
}

// ##### Creador de todos
function createTodo(todoText) {
  const label = document.createElement("label");
  label.innerText = todoText;
  label.classList.add("task-label");

  const todoInput = document.createElement("input");
  todoInput.type = "checkbox";
  todoInput.setAttribute("id", `todo${1}`);
  label.appendChild(todoInput);

  page.appendChild(label);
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
    const newTodo = {
      text: inputValue,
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
