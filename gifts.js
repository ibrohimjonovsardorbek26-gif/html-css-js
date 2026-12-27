const gifts = [
  {
    image: "./images/giving1.png",
    title: "Surprise gifts",
    text: "They are the best gifts there is.",
  },
  {
    image: "./images/giving2.png",
    title: "Ornaments",
    text: "Give a moment to decorate",
  },
  {
    image: "./images/giving3 1.png",
    title: "Lots of love",
    text: "Give away feelings that last forever",
  },
];

export function renderGifts() {
  const giftsContainer = document.querySelector(".gifts");

  giftsContainer.innerHTML = gifts
    .map((gift) => {
      return `
        <div class="gift">
          <img class="gift-picture" src="${gift.image}" alt="${gift.title}">
          <h2 class="gift-title">${gift.title}</h2>
          <p class="gift-str">${gift.text}</p>
        </div>
      `;
    })
    .join("");
}
