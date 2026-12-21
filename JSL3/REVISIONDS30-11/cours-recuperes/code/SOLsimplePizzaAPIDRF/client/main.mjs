import { getPizzas } from "./api/pizzas.mjs";
import { getIngredients } from "./api/ingredients.mjs";
import { displayPizzas } from "./views/pizzaView.mjs";

const pizzasContainer = document.querySelector("#pizzas");
const ingredientSelect = document.querySelector("#ingredient");
const filterButton = document.querySelector("#filter-button");
const resetButton = document.querySelector("#reset-button");

const ingredients = await getIngredients();

ingredients.forEach((ingredient) => {
  const option = document.createElement("option");
  option.value = ingredient.name;
  option.textContent = ingredient.name;
  ingredientSelect.append(option);
});

async function loadPizzas(ingredient = "") {
  try {
    const pizzas = await getPizzas(ingredient);
    displayPizzas(pizzasContainer, pizzas, ingredients);
  } catch (error) {
    pizzasContainer.textContent = error.message;
  }
}

filterButton.addEventListener("click", () => {
  loadPizzas(ingredientSelect.value);
});

resetButton.addEventListener("click", () => {
  ingredientSelect.value = "";
  loadPizzas();
});

loadPizzas();
