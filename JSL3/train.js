const ingredients = [
  { id: 1, name: "Tomato", category: "Vegetable", calories: 18, price: 0.5 },
  { id: 2, name: "Onion", category: "Vegetable", calories: 40, price: 0.3 },
  { id: 3, name: "Cheese", category: "Dairy", calories: 110, price: 0.8 },
  { id: 4, name: "Basil", category: "Herb", calories: 5, price: 0.2 },
  { id: 5, name: "Ham", category: "Meat", calories: 145, price: 1.2 },
  { id: 6, name: "Mushroom", category: "Vegetable", calories: 22, price: 0.6 },
];

const pizzas = [
  { id: 1, name: "Margherita", ingredients: [1, 3, 4] },
  { id: 2, name: "Reine", ingredients: [1, 3, 5, 6] },
  { id: 3, name: "Végétarienne", ingredients: [1, 2, 6, 4] },
];

/*const pizzaNomIng = pizzas.map(pizza => pizza.name); 
console.log(pizzaNomIng);

const onlyVege =  ingredients.filter(ing => ing.category == "Vegetable");
console.log(onlyVege);*/

/*const enrichPizza = (pizzas, ingredients) => 
	{	
	const newTab = pizzas.map( pizza => 
		({
		...pizza,
		ingredients : pizza.ingredients.map(id => {
			return ingredients?.find(ing => ing.id === id) || null;
		})}));
	return newTab;
	};
const resultat = enrichPizza(pizzas, ingredients);
console.log(resultat[0]);
console.log(pizzas[0]);    
debugger;*/

const newTab = pizzas.map(pizza =>
	({
		...pizza,
		ingredients : pizza.ingredients.map(id => 
			{
				return ingredients.find(ing => ing.id === id) || null; 
			})
	}));

console.log(newTab);
debugger;