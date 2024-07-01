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
  label.setAttribute("id", `label-${todo.id}`);

  const todoInput = document.createElement("input");
  todoInput.type = "checkbox";
  todoInput.setAttribute("id", `todo${1}`);

  const closeButton = document.createElement("button");
  closeButton.innerText = "x";
  closeButton.setAttribute("id", todo.id);
  closeButton.addEventListener("click", (event) => {
    console.log("Eliminando Todo", parseInt(event.target.id));
    let indexObjective = parseInt(event.target.id);
    todosArray.splice(indexObjective, 1);
    createTodoPage();
  });

  const editButton = document.createElement("button");
  editButton.innerText = "Edit";
  editButton.setAttribute("id", todo.id);
  editButton.addEventListener("click", (event) => {
    const labelText = document.getElementById(`label-${event.target.id}`);

    console.log("Estar oprimiendo el edit button", labelText.innerText);
    modifyTask(labelText);
  });

  label.appendChild(todoInput);

  container.appendChild(label);
  container.appendChild(closeButton);
  container.appendChild(editButton);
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
  todoBox.classList.add("todo-container");
  todoBox.appendChild(label);
  todoBox.appendChild(buttonInput);

  let main = document.getElementById("main-section");
  main.appendChild(todoBox);
}

function modifyTask(todo) {
  const index = todo.id.split(/\-+/g);
  console.log("Este es el index: ", index[1]);
  const label = document.createElement("label");
  label.innerText = "Change text for the Todo: ";

  const todoInput = document.createElement("input");
  todoInput.setAttribute("id", "todoInput");
  todoInput.value = todo.innerText;
  label.appendChild(todoInput);

  const buttonInput = document.createElement("button");
  buttonInput.innerText = "Modify";

  buttonInput.addEventListener("click", () => {
    const inputValue = document.getElementById("todoInput").value;
    if (inputValue !== null && inputValue !== "") {
    }
    console.log("Estas modificando un todo: ", index[1]);
    console.log("Probando propiedades de text: ", todosArray[index[1] - 1]);
    todosArray[index[1] - 1].text = inputValue;
    createTodoPage();
  });

  let todoBox = document.createElement("article");
  todoBox.classList.add("todo-container");
  todoBox.appendChild(label);
  todoBox.appendChild(buttonInput);

  let main = document.getElementById("main-section");
  main.appendChild(todoBox);
}
