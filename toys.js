const toys = [
  {
    image: "./images/toy1.png",
    price: "$18",
    name: "Christmas Wreath",
  },
  {
    image: "./images/toy2.png",
    price: "$95",
    name: "Reindeer",
  },
  {
    image: "./images/toy3.png",
    price: "$20",
    name: "Snow globe",
  },
];

export function renderToys() {
  const toysContainer = document.querySelector(".toys");

  toysContainer.innerHTML = toys
    .map((toy) => {
      return `
        <div class="toy">
          <img class="toy-image" src="${toy.image}" alt="${toy.name}">

          <h2 class="toy-price">${toy.price}</h2>
          <p class="toy-str">${toy.name}</p>

          <button class="like-btn">
            <img src="./images/Button (1).png" alt="Like">
          </button>
        </div>
      `;
    })
    .join("");
}
