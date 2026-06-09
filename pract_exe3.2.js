// Single Dimensional Arrays

const shoppingList = [];
shoppingList.push("Milk", "Bread", "Apples");

shoppingList.splice(1, 1, "Bananas", "Eggs");
console.log(shoppingList);

shoppingList.pop();
console.log(shoppingList);

shoppingList.sort();
console.log(shoppingList);

const indexOfMilk = shoppingList.indexOf("Milk");
console.log(indexOfMilk);

shoppingList.splice(2, 0, "Carrots", "Lettuce");
console.log(shoppingList);

const newShoppingList = ["Juice", "Pop"];
const newShoppingListUpdated = shoppingList.concat(newShoppingList);
console.log(newShoppingListUpdated);

newShoppingListUpdated.sort();
console.log(newShoppingListUpdated);

let lastIndexOfPop = newShoppingListUpdated.lastIndexOf("Pop");
console.log(lastIndexOfPop);
