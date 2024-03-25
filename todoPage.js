//Obteniendo el elemento de la pagina
let page = document.getElementById("main-section");

function createTodoPage(){

  let parrafo = document.createElement("p");
  parrafo.innerText = "Pagina de todo"
  console.log("Iniciando la Todo Page");

  page.appendChild(parrafo);

  createTodo();
}

function createTodo(){
  const label = document.createElement("label");
  label.innerText = "este es el label ";

  const todoInput = document.createElement("input");
  todoInput.type = "checkbox";
  todoInput.setAttribute("id", `todo${1}`);
  label.appendChild(todoInput);
  
  page.appendChild(label);
}

