# JavaScript from Beginner to Pro — Chapter 3: Arrays & Objects

This chapter covers two of JavaScript's most essential data structures: **arrays** and **objects**. The exercises progress from basic array operations through multidimensional arrays, object creation, and finally combining both structures together.

---

## Topics Covered

| Topic | Description |
|---|---|
| Arrays | Creating, modifying, and reading array elements |
| Array Methods | `push`, `pop`, `splice`, `sort`, `indexOf`, `lastIndexOf`, `concat`, `unshift` |
| Multidimensional Arrays | Arrays nested within arrays |
| Objects | Creating objects with key-value pairs, dot and bracket notation |
| Arrays & Objects Combined | Arrays of objects, objects containing arrays |

---

## Files

### [pract_ex3.1.js](pract_ex3.1.js) — Arrays (Basics)
Introduction to arrays. Covers creating an array literal, updating elements by index, checking `length`, and sorting both string and numeric arrays.

```js
const groceryList = ["Milk", "Bread", "Apples"];
groceryList[1] = "Bananas";
```

---

### [pract_exe3.2.js](pract_exe3.2.js) — Single Dimensional Arrays
A deeper look at array methods using a shopping list scenario:

- `push()` — add items to the end
- `splice()` — insert or remove items at a position
- `pop()` — remove the last item
- `sort()` — alphabetically sort items
- `indexOf()` / `lastIndexOf()` — find item positions
- `concat()` — merge two arrays

---

### [pract_exe3.3.js](pract_exe3.3.js) — Multidimensional Arrays
Explores arrays nested inside other arrays (arrays of arrays). Uses `console.dir` with `{ depth: null }` to print deeply nested structures in full.

```js
let arrofArrays = [[arr1, arr2, arr3]];
```

---

### [pract_exe3.4.js](pract_exe3.4.js) — Objects in JavaScript
Introduces JavaScript objects. Covers:

- Defining an object with multiple property types (string, number)
- Reading properties via dot notation (`myCar.make`)
- Adding new properties dynamically via bracket notation (`myCar["color"] = "Black"`)

---

### [pract_exe3.5.js](pract_exe3.5.js) — Objects in Arrays, Arrays in Objects
Demonstrates how arrays and objects can be combined:

- Three friend objects pushed into an array stored inside another object
- Models a real-world pattern (e.g. a contacts list or user group)

```js
let people = { friends: [] };
people.friends.push(friend1, friend2, friend3);
```

---

### [chap_project.js](chap_project.js) — Chapter Project: Array Manipulation & Product Catalogue
The end-of-chapter project consolidates all concepts. It has two parts:

1. **Array Manipulation** — builds a mixed-type array using `push`, `pop`, `unshift`, and direct index assignment to demonstrate precise control over array contents.

2. **Company Product Catalogue** — creates an array of product objects (`name`, `model`, `cost`, `quantity`) and logs the full catalogue as well as a single product by index.

---

## How to Run

No dependencies or build tools needed. Run any file directly with Node.js:

```bash
node pract_ex3.1.js
node pract_exe3.2.js
node pract_exe3.3.js
node pract_exe3.4.js
node pract_exe3.5.js
node chap_project.js
```

**Requirement:** [Node.js](https://nodejs.org) installed on your machine.

---

## Key Concepts Summary

- Arrays are **ordered**, **zero-indexed**, and can hold **mixed types**.
- Objects store data as **key-value pairs** and can be extended dynamically.
- Arrays and objects are **composable** — objects can contain arrays, and arrays can contain objects.
- Common array methods (`push`, `pop`, `splice`, `sort`, `concat`) are the building blocks of most JavaScript data manipulation.
