/**
 * Servidor TCP - Chat Simple
 * Puerto: 5000
 * Maneja múltiples clientes
 */

const net = require('net');

// Array para almacenar los clientes conectados
const clientes = [];

// Crear el servidor TCP
const server = net.createServer((socket) => {
  // Agregar nuevo cliente al array
  clientes.push(socket);
  console.log('Nuevo cliente conectado. Total clientes:', clientes.length);

  // Manejar datos recibidos del cliente
  socket.on('data', (data) => {
    const mensaje = data.toString().trim();
    console.log(`Mensaje del cliente: ${mensaje}`);

    // Responder al cliente con confirmación
    socket.write('Mensaje recibido');
  });

  // Manejar cierre de conexión del cliente
  socket.on('close', () => {
    const index = clientes.indexOf(socket);
    if (index !== -1) clientes.splice(index, 1);
    console.log('Cliente desconectado. Total clientes:', clientes.length);
  });

  // Manejar errores
  socket.on('error', (err) => {
    console.log('Error en la conexión del cliente:', err.message);
  });
});

// Escuchar en el puerto 5000
server.listen(5000, () => {
  console.log('Servidor TCP escuchando en el puerto 5000...');
});
