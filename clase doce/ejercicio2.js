
/* 
Ejercicio 2: Servidor TCP que Normaliza Rutas
Objetivo: Crear un servidor TCP que reciba rutas y devuelva la versión normalizada.
*/

const net = require('net');
const path = require('path');

const server = net.createServer((socket) => {
  console.log('Cliente conectado.');

  socket.on('data', (data) => {
    const ruta = data.toString().trim();
    console.log(`Ruta recibida: ${ruta}`);

    const normalizada = path.normalize(ruta);
    socket.write(`Ruta normalizada: ${normalizada}\n`);
  });

  socket.on('end', () => {
    console.log('Cliente desconectado.');
  });

  socket.on('error', (err) => {
    console.error(`Error: ${err.message}`);
  });
});

server.listen(8081, () => {
  console.log('Servidor TCP escuchando en el puerto 8081...');
});