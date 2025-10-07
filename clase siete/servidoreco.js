/*

EJERCICIO 1: Servidor de Eco
- Recibe datos de un cliente y los devuelve tal cual.
- Imprime en consola conexiones, desconexiones y datos recibidos.
*/

const net = require("net");

// Para ejercicios que requieran múltiples clientes
let contadorClientes = 0;
let clientes = [];

function ejercicio1() {
  const server = net.createServer((socket) => {
    console.log("Cliente conectado.");

    socket.on("data", (data) => {
      console.log("Mensaje recibido del cliente:", data.toString().trim());
      socket.write(data); // devuelve el mensaje
    });

    socket.on("end", () => console.log("Cliente se ha desconectado."));
    socket.on("close", () => console.log("Conexión cerrada."));
  });

  server.listen(5000, () => {
    console.log("Servidor de Eco escuchando en puerto 5000...");
  });
}

// ejercicio1();


/*

EJERCICIO 2: Servidor con Timeout
- Cierra conexión si no recibe datos en 10 segundos.
*/

function ejercicio2() {
  const server = net.createServer((socket) => {
    console.log("Cliente conectado.");

    socket.setTimeout(10000); // 10 segundos

    socket.on("timeout", () => {
      console.log("Cliente inactivo. Cerrando conexión.");
      socket.end("Tiempo de espera agotado.\n");
    });

    socket.on("data", (data) => {
      console.log("Mensaje recibido:", data.toString().trim());
      socket.write(`Eco: ${data.toString()}`);
      socket.setTimeout(10000); // reinicia el timeout
    });

    socket.on("end", () => console.log("Cliente se ha desconectado."));
  });

  server.listen(5001, () => {
    console.log("Servidor con Timeout escuchando en puerto 5001...");
  });
}

// ejercicio2();


/*

EJERCICIO 3: Servidor de Mensajes Personalizados
- Responde según el mensaje recibido
*/

function ejercicio3() {
  const server = net.createServer((socket) => {
    console.log("Cliente conectado.");

    socket.on("data", (data) => {
      const msg = data.toString().trim();
      if (msg === "Hola") {
        socket.write("¡Bienvenido!\n");
      } else if (msg === "Adiós") {
        socket.write("¡Hasta luego!\n");
        socket.end();
      } else {
        socket.write(`Mensaje recibido: ${msg}\n`);
      }
    });

    socket.on("end", () => console.log("Cliente se ha desconectado."));
  });

  server.listen(5002, () => {
    console.log("Servidor de Mensajes Personalizados en puerto 5002...");
  });
}

// ejercicio3();


/*

EJERCICIO 4: Servidor con Manejo de Errores
- Imprime errores sin cerrar el servidor
*/

function ejercicio4() {
  const server = net.createServer((socket) => {
    console.log("Cliente conectado.");

    socket.on("error", (err) => {
      console.log("Ocurrió un error:", err.message);
      socket.destroy();
    });

    socket.on("end", () => console.log("Cliente se ha desconectado."));
  });

  server.listen(5003, () => {
    console.log("Servidor con manejo de errores en puerto 5003...");
  });
}

// ejercicio4();


/*
EJERCICIO 5: Servidor con Contador de Conexiones
- Mantiene un contador de clientes conectados
*/

function ejercicio5() {
  const server = net.createServer((socket) => {
    contadorClientes++;
    console.log("Cliente conectado. Total:", contadorClientes);
    socket.write(`Clientes conectados: ${contadorClientes}\n`);

    socket.on("close", () => {
      contadorClientes--;
      console.log("Cliente desconectado. Total:", contadorClientes);
    });
  });

  server.listen(5004, () => {
    console.log("Servidor con contador en puerto 5004...");
  });
}

// ejercicio5();


/*

EJERCICIO 6: Servidor de Comandos
- Ejecuta comandos simples según mensaje recibido
*/

function ejercicio6() {
  const server = net.createServer((socket) => {
    console.log("Cliente conectado.");

    socket.on("data", (data) => {
      const cmd = data.toString().trim().toLowerCase();
      if (cmd === "fecha") {
        socket.write(`Fecha y hora actual: ${new Date()}\n`);
      } else if (cmd === "ip") {
        socket.write(`Tu IP es: ${socket.remoteAddress}\n`);
      } else if (cmd === "salir") {
        socket.write("Cerrando conexión...\n");
        socket.end();
      } else {
        socket.write("Comando no reconocido.\n");
      }
    });

    socket.on("end", () => console.log("Cliente se ha desconectado."));
  });

  server.listen(5005, () => {
    console.log("Servidor de Comandos en puerto 5005...");
  });
}

// ejercicio6();


/*
====================================
EJERCICIO 7: Servidor de Chat Grupal
- Reenvía mensajes a todos los clientes conectados
*/

function ejercicio7() {
  const server = net.createServer((socket) => {
    clientes.push(socket);
    console.log("Cliente conectado. Total:", clientes.length);

    socket.write("¡Bienvenido al chat grupal!\n");

    socket.on("data", (data) => {
      const msg = data.toString().trim();
      for (let c of clientes) {
        if (c !== socket) {
          c.write(`Mensaje de un compañero: ${msg}\n`);
        }
      }
    });

    socket.on("end", () => {
      clientes = clientes.filter((c) => c !== socket);
      console.log("Cliente desconectado. Total:", clientes.length);
      for (let c of clientes) {
        c.write("Un cliente se ha desconectado.\n");
      }
    });
  });

  server.listen(5006, () => {
    console.log("Servidor de Chat Grupal en puerto 5006...");
  });
}

// ejercicio7();


/*
====================================
EJERCICIO 8: Servidor con Autenticación Simple
- Solicita usuario y contraseña antes de permitir mensajes
*/

function ejercicio8() {
  const server = net.createServer((socket) => {
    console.log("Cliente conectado.");
    const usuarioCorrecto = "admin";
    const contraseñaCorrecta = "1234";

    socket.write("Ingrese usuario: ");
    let estado = "usuario";

    socket.on("data", (data) => {
      const input = data.toString().trim();
      if (estado === "usuario") {
        if (input === usuarioCorrecto) {
          socket.write("Ingrese contraseña: ");
          estado = "contraseña";
        } else {
          socket.write("Usuario incorrecto. Cerrando conexión.\n");
          socket.end();
        }
      } else if (estado === "contraseña") {
        if (input === contraseñaCorrecta) {
          socket.write("¡Autenticación correcta! Puedes enviar mensajes.\n");
          estado = "autenticado";
        } else {
          socket.write("Contraseña incorrecta. Cerrando conexión.\n");
          socket.end();
        }
      } else if (estado === "autenticado") {
        socket.write(`Mensaje recibido: ${input}\n`);
      }
    });

    socket.on("end", () => console.log("Cliente se ha desconectado."));
    socket.on("error", (err) => {
      console.log("Ocurrió un error:", err.message);
      socket.destroy();
    });
  });

  server.listen(5007, () => {
    console.log("Servidor con autenticación en puerto 5007...");
  });
}


