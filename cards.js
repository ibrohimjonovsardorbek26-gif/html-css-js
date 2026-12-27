const cards = [
  {
    image: "./images/card1.png",
    price: "$15",
    name: "Gingerbread",
  },
  {
    image: "./images/card2.png",
    price: "$22",
    name: "Santa Claus Hat",
  },
  {
    image: "./images/card3.png",
    price: "$12",
    name: "Candy Stick",
  },
  {
    image: "./images/card4.png",
    price: "$48",
    name: "Christmas Tree",
  },
  {
    image: "./images/card5.png",
    price: "$35",
    name: "Snowman",
  },
];

export function renderCards() {
  const cardsContainer = document.querySelector(".cards");

  cardsContainer.innerHTML = cards
    .map((card) => {
      return `
        <div class="card">
          <button class="like">
            <img src="./images/bx-heart.svg.png" alt="Like">
          </button>

          <img class="card-image" src="${card.image}" alt="${card.name}">

          <h2 class="price">${card.price}</h2>
          <p class="name-text">${card.name}</p>
        </div>
      `;
    })
    .join("");
}
