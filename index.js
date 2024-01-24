let search = document.getElementById("gift-search");

const imageArray = [
  {
    url: "https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg",
    alt: "A cat",
  },
  {
    url: "https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg",
    alt: "A cat",
  },
];

console.log(imageArray);

function addImage() {
    imageArray.map(gift => {
        
        const figure = document.createElement("figure");
        const img = document.createElement("img");
        img.src = gift.url;
        img.alt = gift.alt;
      
        figure.appendChild(img);
      
        search.appendChild(figure);
    });
}

addImage();
