let search = document.getElementById("gift-search");

// const imageArray = [
//   {
//     url: "https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg",
//     alt: "A cat",
//   },
//   {
//     url: "https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg",
//     alt: "A cat",
//   },
//   {
//     url: "https://media0.giphy.com/media/fMjqwdVxTSD063owz1/giphy.gif?cid=f0d2b4128l3p38sljtr2hhw9mvtjy0gyjiw10qmcqmc55kkn&ep=v1_gifs_trending&rid=giphy.gif&ct=g",
//     alt: "A gift",
//   },
// ];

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

async function obtainDataArray() {
  try {
    const arrayGifts = [];
    const giftImages = await getGiftFetch();

    giftImages.data.map((gift) => {
      const giftObject = {
        url: gift.images.original.webp,
        alt: gift.title,
      };

      arrayGifts.push(giftObject);
    })

    return arrayGifts;
  } catch (error) {
    console.error(error)
  }
}

async function addImage() {
  const imageArray = await obtainDataArray();
  imageArray.map((gift) => {
    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = gift.url;
    img.alt = gift.alt;
    img.loading = 'lazy';

    figure.appendChild(img);

    search.appendChild(figure);
  });
}

addImage();

