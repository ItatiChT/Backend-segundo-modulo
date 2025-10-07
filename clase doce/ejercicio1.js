
/* 
Ejercicio 1: Servidor TCP que Valida Rutas
Objetivo: Crear un servidor TCP que acepte rutas desde el cliente 
y responda si la ruta es absoluta o relativa.
*/

const net = require('net');
const path = require('path');

const server = net.createServer((socket) => {
  console.log('Cliente conectado.');

  socket.on('data', (data) => {
    const ruta = data.toString().trim();
    console.log(`Ruta recibida: ${ruta}`);

    if (path.isAbsolute(ruta)) {
      socket.write('La ruta es ABSOLUTA.\n');
    } else {
      socket.write('La ruta es RELATIVA.\n');
    }
  });

  socket.on('end', () => {
    console.log('Cliente desconectado.');
  });

  socket.on('error', (err) => {
    console.error(`Error: ${err.message}`);
  });
});

server.listen(8080, () => {
  console.log('Servidor TCP escuchando en el puerto 8080...');
});
