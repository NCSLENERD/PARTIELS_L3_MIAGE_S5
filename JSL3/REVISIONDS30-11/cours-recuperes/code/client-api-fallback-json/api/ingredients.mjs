import { API_URL, LOCAL_INGREDIENTS_URL } from "../config.mjs";

async function loadIngredients() {
  console.count("Chargement des ingrédients");
  try {
    const response = await fetch(`${API_URL}/ingredients/`);

    if (!response.ok) {
      throw new Error("API indisponible");
    }

    return await response.json();
  } catch (error) {
    console.warn("API inaccessible : chargement local des ingrédients.");

    const response = await fetch(LOCAL_INGREDIENTS_URL);

    if (!response.ok) {
      throw new Error("Impossible de charger les ingrédients locaux.");
    }

    return response.json();
  }
}

// export function getIngredients() {
//   return loadIngredients();
// }

// pour ne pas charger les ingrédients à chaque appel de getIngredients, on peut utiliser une promesse partagée. Cependant, cette approche peut poser des problèmes si l'état des ingrédients change côté serveur et que l'on souhaite toujours obtenir les données les plus récentes.
let ingredientsPromise;

export function getIngredients() {
  if (!ingredientsPromise) {
    ingredientsPromise = loadIngredients();
  }

  return ingredientsPromise;
}