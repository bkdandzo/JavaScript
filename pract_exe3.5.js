// Objects in Arrays, Arrays in Objects

let friend1 = {
  firstName: "Nini",
  lastName: "Kiki",
  idValue: 1,
};

let friend2 = {
  firstName: "Mimi",
  lastName: "Lala",
  idValue: 2,
};

let friend3 = {
  firstName: "Titi",
  lastName: "Bobo",
  idValue: 3,
};

let people = {
  friends: [],
};

people.friends.push(friend1, friend2, friend3);
console.log(people);
