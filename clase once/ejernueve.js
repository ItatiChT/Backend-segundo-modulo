const readline = require('readline-sync');

const peso = readline.questionFloat('Ingresá tu peso (kg): ');
const altura = readline.questionFloat('Ingresá tu altura (m): ');

const imc = (peso / (altura ** 2)).toFixed(2);
console.log(`Tu IMC es ${imc}`);
