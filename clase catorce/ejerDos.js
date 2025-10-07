// Ejercicio 2: Ordenar una lista de números ingresados por el usuario
const readlineSync = require('readline-sync');

// Solicitamos la lista de números separados por comas
const input = readlineSync.question('Ingrese números separados por comas: ');

// Convertimos el input a un array de números
let numbers = input.split(',').map(num => Number(num.trim()));

// Ordenamos los números de menor a mayor
numbers.sort((a, b) => a - b);

// Mostramos la lista ordenada
console.log('Lista ordenada: ', numbers);
