const readline = require('readline-sync');
const clave = readline.question('Ingresá tu contraseña: ', { hideEchoBack: true });

if (clave === 'secreto123') {
  console.log('Acceso concedido');
} else {
  console.log(' Acceso denegado');
}
