import { API_URL, LOCAL_PIZZAS_URL } from "../config.mjs";

export async function getPizzas() {
  try {
    const response = await fetch(`${API_URL}/pizzas/`);

    if (!response.ok) {
      throw new Error("API indisponible");
    }

    return await response.json();
  } catch (error) {
    console.warn("API inaccessible : chargement local des pizzas.");

    const response = await fetch(LOCAL_PIZZAS_URL);

    if (!response.ok) {
      throw new Error("Impossible de charger les pizzas locales.");
    }

    return response.json();
  }
}

export async function getPizzaByName(name) {
  try {
    const response = await fetch(
      `${API_URL}/pizzas/${encodeURIComponent(name)}/`,
    );

    if (!response.ok) {
      throw new Error("Pizza introuvable.");
    }

    return await response.json();
  } catch (error) {
    console.warn("API inaccessible : recherche locale de la pizza.");

    const pizzas = await getPizzas();

    const pizza = pizzas.find((pizza) => pizza.name === name);

    if (!pizza) {
      throw new Error("Pizza introuvable.");
    }

    return pizza;
  }
}


