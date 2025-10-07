const net = require('net');
const readlineSync = require('readline-sync');

const PORT = 4000;

const client = net.createConnection({ port: PORT }, () => {
  console.log('Conectado al servidor');

  const bookId = readlineSync.question('Ingrese el ID del libro: ');
  client.write(bookId);
});

client.on('data', data => {
  console.log('Respuesta del servidor:\n', data.toString());
  client.end();
});

client.on('end', () => console.log('Desconectado del servidor'));
