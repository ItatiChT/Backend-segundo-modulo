// Ejercicio 3: Cifrado y descifrado básico usando AES-256-CBC
const crypto = require('crypto');
const readlineSync = require('readline-sync');

// Clave y vector de inicialización (deben tener longitud específica)
const key = crypto.randomBytes(32); // 32 bytes = 256 bits
const iv = crypto.randomBytes(16);  // 16 bytes

// Solicitamos texto al usuario
const text = readlineSync.question('Ingrese el texto a cifrar: ');

// Cifrado
const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
let encrypted = cipher.update(text, 'utf8', 'hex');
encrypted += cipher.final('hex');

console.log(`Texto cifrado: ${encrypted}`);

// Descifrado
const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
let decrypted = decipher.update(encrypted, 'hex', 'utf8');
decrypted += decipher.final('utf8');

console.log(`Texto descifrado: ${decrypted}`);
