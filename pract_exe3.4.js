// Objects in JS

let myCar = {
  make: "Benz",
  model: 2023,
  engineCap: "2.0T",
  numOfDoors: 4,
  typeOfRims: "Alloy",
};

let color = myCar.color;
myCar["color"] = "Black";

let forSale = myCar.forSale;
myCar["forSale"] = "Available";

console.log(myCar);
console.log(myCar.make);
console.log(myCar.model);
console.log(myCar.forSale);
