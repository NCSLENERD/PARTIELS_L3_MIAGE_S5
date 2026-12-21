import { calculatePrice } from "../utils/price.mjs";

function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );
}

function renderPizza(pizza, ingredients) {
  const selectedIngredients = ingredients.filter((ingredient) =>
    pizza.ingredients.includes(ingredient.id),
  );

  const ingredientNames = selectedIngredients
    .map((ingredient) => escapeHTML(ingredient.name))
    .join(", ");

  const price = calculatePrice(pizza, ingredients);

  return `
    <div class="col-md-6 col-lg-4">
      <div class="card h-100 shadow-sm">
        <div class="card-body">
          <h2 class="h5 card-title">
            ${escapeHTML(pizza.name)}
          </h2>
          <img src="${pizza.img}" alt="${escapeHTML(pizza.name)}" class="img-fluid mb-3" />

          <p class="card-text">
            ${ingredientNames || "Aucun ingrédient"}
          </p>

          <p class="fw-bold text-primary mb-0">
            ${price.toFixed(2)} €
          </p>
        </div>
      </div>
    </div>
  `;
}

export function displayPizzas(container, pizzas, ingredients) {
  container.innerHTML = pizzas
    .map((pizza) => renderPizza(pizza, ingredients))
    .join("");
}
