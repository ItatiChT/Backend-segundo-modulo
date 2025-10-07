const readline = require('readline-sync');
const lista = [];

let item;
do {
  item = readline.question('Agregá un producto (o presioná ENTER para terminar): ');
  if (item) lista.push(item);
} while (item);

console.log('🛒 Tu lista de compras:', lista);
