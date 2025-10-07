/* 
Ejercicio 1: Crear el servidor básico
Objetivo: Configurar un servidor TCP que escuche en el puerto 5000.
Guía paso a paso:
1. Crea un archivo llamado servidor.js.
2. Importa el módulo 'net'.
3. Usa el método que crea un servidor.
4. Configura el servidor para que escuche en el puerto 5000.
5. Agrega un mensaje en la consola para confirmar que el servidor está listo.
*/

const net = require("net");

// Crear el servidor TCP
const server = net.createServer((socket) => {
  /* 
  Ejercicio 2: Detectar conexiones de clientes
  Objetivo: Mostrar en la consola cuando un cliente se conecta al servidor.
  Guía paso a paso:
  1. La función de callback se ejecuta cada vez que un cliente se conecta.
  2. Agregar un mensaje en la consola: "¡Un cliente se ha conectado!".
  */
  console.log("¡Un cliente se ha conectado!");

  /* 
  Ejercicio 3: Recibir y mostrar datos del cliente
  Objetivo: Mostrar en la consola cualquier mensaje que el cliente envíe al servidor.
  Guía paso a paso:
  1. Usa el evento 'data' en el socket.
  2. Convierte los datos recibidos en texto con .toString().
  3. Muestra el mensaje en la consola.
  */
  socket.on("data", (data) => {
    const mensaje = data.toString().trim();
    console.log(`Mensaje recibido del cliente: ${mensaje}`);

    /* 
    Ejercicio 4: Responder al cliente
    Objetivo: Enviar una respuesta al cliente después de recibir un mensaje.
    Guía paso a paso:
    1. Dentro del evento 'data', usa socket.write() para enviar datos.
    2. Envía un mensaje: "¡Hola, cliente! Tu mensaje fue recibido correctamente."
    */
    socket.write("¡Hola, cliente! Tu mensaje fue recibido correctamente.\n");
  });

  /* 
  Ejercicio 5: Detectar cuando el cliente se desconecta
  Objetivo: Mostrar en la consola un mensaje cuando el cliente cierra la conexión.
  Guía paso a paso:
  1. Usa el evento 'end' en el socket.
  2. Agrega un mensaje: "El cliente se ha desconectado."
  */
  socket.on("end", () => {
    console.log("El cliente se ha desconectado.");
  });
});

// Hacer que el servidor escuche en el puerto 5000
const PUERTO = 5000;
server.listen(PUERTO, () => {
  console.log(`Servidor TCP escuchando en el puerto ${PUERTO}...`);
});
