// Ejercicio 1: Generar hash SHA-256 de un texto ingresado por el usuario
const crypto = require('crypto');
const readlineSync = require('readline-sync');

// Pedimos al usuario que ingrese un texto
const input = readlineSync.question('Ingrese un texto para generar su hash SHA-256: ');

// Generamos el hash
const hash = crypto.createHash('sha256').update(input).digest('hex');

// Mostramos el resultado
console.log(`Hash SHA-256 generado: ${hash}`);
