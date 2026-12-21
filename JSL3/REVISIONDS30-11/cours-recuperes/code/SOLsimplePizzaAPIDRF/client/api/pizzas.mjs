import { API_URL } from "../config.mjs";


export async function getPizzas(ingredient = "") {
  const url = ingredient
    ? `${API_URL}/pizzas/?ingredient=${encodeURIComponent(ingredient)}`
    : `${API_URL}/pizzas/`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Impossible de charger les pizzas.");
  }

  return response.json();
}
