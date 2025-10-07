const readline = require('readline-sync');

const dolares = readline.questionFloat('Ingresá la cantidad en dólares: ');
const euros = (dolares * 0.85).toFixed(2);
console.log(`💶 ${dolares} USD equivalen a ${euros} EUR.`);
