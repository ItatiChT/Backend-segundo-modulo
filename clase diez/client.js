/**
 * Cliente TCP - Chat Simple
 * Conecta al servidor en localhost:5000
 * Permite enviar mensajes y ver respuestas
 */

const net = require('net');
const readlineSync = require('readline-sync');

// Crear conexión con el servidor
const client = net.createConnection({ host: 'localhost', port: 5000 }, () => {
  console.log('Conectado al servidor.');
});

// Mostrar mensajes recibidos del servidor
client.on('data', (data) => {
  console.log('Servidor:', data.toString());
});

// Manejar cierre de conexión
client.on('close', () => {
  console.log('Desconectado del servidor.');
});

// Manejar errores
client.on('error', (err) => {
  console.log('Error de conexión:', err.message);
});

// Función para enviar mensajes al servidor
function enviarMensajes() {
  while (true) {
    let mensaje = readlineSync.question('> ');
    if (mensaje.toLowerCase() === 'salir') {
      console.log('Cerrando conexión...');
      client.end();
      break;
    }
    client.write(mensaje);
  }
}

// Iniciar envío de mensajes
enviarMensajes();
