let search = document.getElementById("main-section");

const divInput = document.createElement("div");
divInput.classList.add("div-input_search");
search.appendChild(divInput);

const divGiftSearch = document.createElement("div");
divGiftSearch.setAttribute("id", "gift-search");
search.appendChild(divGiftSearch);


async function getGiftFetch() {
  try {
    const response = await fetch(
      "https://api.giphy.com/v1/gifs/trending?api_key=wrr9fSSmlEzjOBq08PdGUys0oLRjQEfZ&limit=25&offset=0&rating=g&bundle=messaging_non_clips"
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error in request: ", error);
    throw error;
  }
}

async function getGiftSearchFetch(query) {
  try {
    const response = await fetch(
      `https://api.giphy.com/v1/gifs/search?api_key=wrr9fSSmlEzjOBq08PdGUys0oLRjQEfZ&q=${query}&limit=25&offset=0&rating=g&lang=en&bundle=messaging_non_clips`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error in request: ", error);
    throw error;
  }
}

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

async function addImage(dataApi) {
  while (divGiftSearch.firstChild) {
    divGiftSearch.removeChild(divGiftSearch.firstChild);
  }

  const imageArray = await obtainDataArray(dataApi);
  imageArray.map((gift) => {
    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = gift.url;
    img.alt = gift.alt;
    img.loading = "lazy";

    figure.appendChild(img);

    divGiftSearch.appendChild(figure);
  });
}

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

  divInput.appendChild(label);
  divInput.appendChild(buttonInput);
  
}

addSearch();
getGiftFetch().then((response) => addImage(response));
