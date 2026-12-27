import { renderGifts } from "./gifts.js";
import { renderCards } from "./cards.js";
import { renderToys } from "./toys.js";

renderGifts();
renderCards();
renderToys();

const modeBtn = document.querySelector(".light-dark-mode");

modeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
