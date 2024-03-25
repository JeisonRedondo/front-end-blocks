function createDivsGiftPage(){
let search = document.getElementById("main-section");

const divInput = document.createElement("div");
divInput.classList.add("div-input_search");
divInput.setAttribute("id", "divInput");
search.appendChild(divInput);

const divGiftSearch = document.createElement("div");
divGiftSearch.setAttribute("id", "gift-search");
search.appendChild(divGiftSearch);

  addSearch();
  getGiftFetch().then((response) => addImage(response));
  //getGiftFetch()
  console.log("Creando Gift-Fetch");

}

//Funcion para pedir la información de los gifts 
async function getGiftFetch() {
  try {
    const response = await fetch(
      "https://api.giphy.com/v1/gifs/trending?api_key=HWRRzXfzZn545hUDpb5Zp7hsz1lTQOeV&limit=25&offset=0&rating=g&bundle=low_bandwidth"
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error in request: ", error);
    throw error;
  }
}

//Funcion para generar la búsqueda del tema deseado en los gifts
async function getGiftSearchFetch(query) {
  try {
    const response = await fetch(
      `https://api.giphy.com/v1/gifs/search?api_key=HWRRzXfzZn545hUDpb5Zp7hsz1lTQOeV&q==${query}&limit=25&offset=0&rating=g&lang=en&bundle=low_bandwidth`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error in request: ", error);
    throw error;
  }
}

//Función para trasladar la data de los gifts a objetos
async function obtainDataArray(giftData) {
  try {
    const arrayGifts = [];
    const giftImages = await giftData;

    giftImages.data.map((gift) => {
      const giftObject = {
        url: gift.images.original.webp,
        alt: gift.title,
      };

      arrayGifts.push(giftObject);
    });

    return arrayGifts;
  } catch (error) {
    console.error(error);
  }
}

//--------------------------------------------------------------------------------------------------
//Implementando intersection Observer

function lazyLoadGifts(){
  const images = document.querySelectorAll("#gift-search img");

  const observer = new IntersectionObserver((gifts, observer) => {
    gifts.forEach((gift) => {
      if (gift.isIntersecting) {
        const image = gift.target;
        const src = image.getAttribute("data-src");
        image.src = src;
        observer.unobserve(image);
      }
    });
  },
    {
      threshold:0.2 //Este atributo ajusto el umbral ante el cual se muestra la imagen, este es del 20%
    }
  );

  images.forEach((gift) => {
    observer.observe(gift);
  });
}

//Función para cargar los gifts en el div
async function addImage(dataApi) {
let divGiftSearch = document.getElementById("gift-search");

  while (divGiftSearch.firstChild) {
    divGiftSearch.removeChild(divGiftSearch.firstChild);
  }

  const imageArray = await obtainDataArray(dataApi);
  imageArray.map((gift) => {
    const figure = document.createElement("figure");
    const img = document.createElement("img");
    //img.src = gift.url;
    img.setAttribute("data-src",gift.url);
    img.alt = gift.alt;
    img.loading = "lazy";
    img.width = 300;
    img.height = 300;

    figure.appendChild(img);

    divGiftSearch.appendChild(figure);
  });

  lazyLoadGifts();
}

//Función para cargar los gifts buscados en la pagina
function addSearch() {
  const label = document.createElement("label");
  label.innerText = "Search your gift: ";

  const searchInput = document.createElement("input");
  searchInput.setAttribute("id", "searchInput");
  label.appendChild(searchInput);

  

  const buttonInput = document.createElement("button");
  buttonInput.innerText = "Search";

  buttonInput.addEventListener("click", () => {
    const inputValue = document.getElementById("searchInput").value;
    if (inputValue !== null && inputValue !== "") {
      const giftSearchResponse = getGiftSearchFetch(inputValue);
      giftSearchResponse.then((response) => {
        const searchArray = response;
        addImage(response);
        console.log("searchArray: ", response);
      });
    }
    console.log("Estas haciendo click: ", inputValue);
  });

  let divInput = document.getElementById("divInput");

  divInput.appendChild(label);
  divInput.appendChild(buttonInput);
  
};

createDivsGiftPage();


