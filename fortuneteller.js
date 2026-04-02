const fortune1 = "Your cat will look very cuddly today.";
const fortune2 = "The weather will be nice tomorrow.";
const fortune3 = "Be cautious of your new neighbors.";
const fortune4 = "You will find a new hobby soon.";
const fortune5 = "It would be wise to avoid the color red today.";
const fortune6 = "You will learn something that changes your mindset.";
const fortune7 = "A new opportunity will come your way soon.";
const fortune8 = "A small step today will lead to a big result tomorrow.";
const fortune9 = "Your hard work will start to pay off.";

const randomNumber = Math.floor(Math.random() * 9) + 1;

let selectedFortune;

if (randomNumber === 1) {
  selectedFortune = fortune1;
} else if (randomNumber === 2) {
  selectedFortune = fortune2;
} else if (randomNumber === 3) {
  selectedFortune = fortune3;
} else if (randomNumber === 4) {
  selectedFortune = fortune4;
} else if (randomNumber === 5) {
  selectedFortune = fortune5;
} else if (randomNumber === 6) {
  selectedFortune = fortune6;
} else if (randomNumber === 7) {
  selectedFortune = fortune7;
} else if (randomNumber === 8) {
  selectedFortune = fortune8;
} else if (randomNumber === 9) {
  selectedFortune = fortune9;
}

console.log(selectedFortune);
