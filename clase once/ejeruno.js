const readline = require('readline-sync');

const nombre = readline.question('¿Cómo te llamas? ');
const edad = readline.questionInt('¿Cuántos años tenés? ');

console.log(`¡Hola ${nombre}! Tenés ${edad} años.`);
