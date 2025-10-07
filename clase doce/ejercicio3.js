
/* 
Ejercicio 3: Servidor TCP que Obtiene Información de la Ruta
Objetivo: Crear un servidor TCP que reciba una ruta y devuelva 
la base, el directorio y la extensión del archivo.
*/

const net = require('net');
const path = require('path');

const server = net.createServer((socket) => {
  console.log('Cliente conectado.');

  socket.on('data', (data) => {
    const ruta = data.toString().trim();
    console.log(`Ruta recibida: ${ruta}`);

    const base = path.basename(ruta);
    const dir = path.dirname(ruta);
    const ext = path.extname(ruta);

    const respuesta = `
Información de la ruta:
- Directorio: ${dir}
- Archivo base: ${base}
- Extensión: ${ext}\n`;

    socket.write(respuesta);
  });

  socket.on('end', () => {
    console.log('Cliente desconectado.');
  });

  socket.on('error', (err) => {
    console.error(`Error: ${err.message}`);
  });
});

server.listen(8082, () => {
  console.log('Servidor TCP escuchando en el puerto 8082...');
});

