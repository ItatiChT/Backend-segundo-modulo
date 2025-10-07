const readline = require('readline-sync');
const crypto = require('crypto');

let opcion;
do {
  console.log('\n1. Ver mensaje de bienvenida');
  console.log('2. Generar hash de texto');
  console.log('3. Salir');
  opcion = readline.questionInt('Elegí una opción: ');

  if (opcion === 1) {
    console.log('¡Bienvenida al sistema!');
  } else if (opcion === 2) {
    const texto = readline.question('Ingresá un texto: ');
    const hash = crypto.createHash('sha256').update(texto).digest('hex');
    console.log('Hash generado:', hash);
  }
} while (opcion !== 3);
