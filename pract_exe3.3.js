//Multidimentional Arrays
let arr1 = [1, 2, 3, 4];
let arr2 = [5, 6, 7, 8];
let arr3 = [9, 10, 11, 12];

let arrofArrays = [[arr1, arr2, arr3]];
console.log(arrofArrays);

let arrInArraysOfArrays = [];
arrInArraysOfArrays = [arrofArrays, arrofArrays, arrofArrays];
console.dir(arrInArraysOfArrays, { depth: null });
