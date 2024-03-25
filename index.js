//Este es el archivo principal

function clearMain(){
  document.getElementById("main-section").innerHTML = "";
    
}

//Agregare un event listener para los botones
const giftPageButton = document.getElementById("gift-page");

giftPageButton.addEventListener("click", () => {
  clearMain();
  createDivsGiftPage();
})

const todoPageButton = document.getElementById("todos-page");

todoPageButton.addEventListener("click", () => {
  clearMain();
  createTodoPage();
})



