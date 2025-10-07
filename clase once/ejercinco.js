const readline = require('readline-sync');

const numeroSecreto = Math.floor(Math.random() * 10) + 1;
let intento;
do {
  intento = readline.questionInt('Adiviná un número entre 1 y 10: ');
  if (intento < numeroSecreto) console.log('Demasiado bajo');
  else if (intento > numeroSecreto) console.log('Demasiado alto');
} while (intento !== numeroSecreto);

console.log('🎉 ¡Adivinaste!');

