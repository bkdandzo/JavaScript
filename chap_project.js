// Manipulating Arrays
const theList = [];

theList.push("JavaScript", 100, true, null, "Python", 50);
theList.pop();
theList.unshift("Kojo Kay");
theList.unshift("FIRST");
theList[3] = "hello World";
theList[3] = "MIDDLE";
theList.push("LAST");

console.log(theList);

// Company Product Catalogue
const productItems = [];

let item1 = {
  name: "Milo",
  model: 2024,
  cost: 50,
  quantity: 100,
};

let item2 = {
  name: "Pencils",
  model: 2025,
  cost: 10,
  quantity: 200,
};

let item3 = {
  name: "Tuna Flakes",
  model: 2024,
  cost: 150,
  quantity: 60,
};

productItems.push(item1, item2, item3);
console.log(productItems);

console.log(productItems[2]);
