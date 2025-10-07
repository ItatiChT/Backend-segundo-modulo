// Ejercicio 4: Generar hash SHA-256 de una contraseña con sal
const crypto = require('crypto');
const readlineSync = require('readline-sync');

// Solicitamos la contraseña y el sal al usuario
const password = readlineSync.question('Ingrese su contraseña: ', { hideEchoBack: true });
const salt = readlineSync.question('Ingrese un valor de "sal" (random o fijo): ');

// Combinamos contraseña y sal
const combined = password + salt;

// Generamos hash SHA-256
const hash = crypto.createHash('sha256').update(combined).digest('hex');

console.log(`Hash de la contraseña con sal: ${hash}`);
