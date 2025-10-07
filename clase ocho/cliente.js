/*

EJERCICIO 1: Conectar y enviar un mensaje al servidor
- Conecta a localhost:5000, envía "¡Hola, servidor!" y muestra respuesta
*/
const net = require("net");
const readline = require("readline");

function ejercicio1() {
  const client = net.createConnection({ host: "localhost", port: 5000 }, () => {
    console.log("Conectado al servidor.");
    client.write("¡Hola, servidor!");
  });

  client.on("data", (data) => {
    console.log("Respuesta del servidor:", data.toString());
  });

  client.on("end", () => console.log("Servidor cerró la conexión."));
}

// ejercicio1();


/*

EJERCICIO 2: Implementar un timeout en la conexión
- Cierra la conexión si no recibe datos en 5 segundos
*/
function ejercicio2() {
  const client = net.createConnection({ host: "localhost", port: 5000 }, () => {
    console.log("Conectado al servidor.");
    client.write("¡Hola, servidor!");
  });

  client.setTimeout(5000);
  client.on("timeout", () => {
    console.log("Tiempo de espera agotado");
    client.end();
  });

  client.on("data", (data) => console.log("Respuesta del servidor:", data.toString()));
  client.on("end", () => console.log("Servidor cerró la conexión."));
}

// ejercicio2();


/*

EJERCICIO 3: Pausar y reanudar la recepción de datos
- Pausa recepción por 3 segundos al recibir el primer mensaje
*/
function ejercicio3() {
  const client = net.createConnection({ host: "localhost", port: 5000 }, () => {
    console.log("Conectado al servidor.");
  });

  let primerMensaje = true;

  client.on("data", (data) => {
    console.log("Mensaje del servidor:", data.toString());
    if (primerMensaje) {
      client.pause();
      console.log("Pausando recepción por 3 segundos...");
      setTimeout(() => {
        client.resume();
        console.log("Reanudando recepción.");
      }, 3000);
      primerMensaje = false;
    }
  });

  client.on("end", () => console.log("Servidor cerró la conexión."));
}

// ejercicio3();


/*

EJERCICIO 4: Manejo de errores en la conexión
- Muestra errores y cierres inesperados
*/
function ejercicio4() {
  const client = net.createConnection({ host: "localhost", port: 5000 });

  client.on("connect", () => client.write("¡Hola, servidor!"));

  client.on("data", (data) => console.log("Servidor:", data.toString()));

  client.on("error", (err) => console.log("Error:", err.message));
  client.on("close", () => console.log("Conexión cerrada inesperadamente"));
}

// ejercicio4();


/*

EJERCICIO 5: Detectar cuando el servidor cierra la conexión
*/
function ejercicio5() {
  const client = net.createConnection({ host: "localhost", port: 5000 }, () => {
    client.write("¿Sigues ahí, servidor?");
  });

  client.on("data", (data) => console.log("Servidor:", data.toString()));

  client.on("end", () => console.log("Servidor cerró la conexión"));
}

// ejercicio5();


/*

EJERCICIO 6: Cliente interactivo con la usuaria
- Puede enviar mensajes y salir con "salir"
*/
function ejercicio6() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  const client = net.createConnection({ host: "localhost", port: 5000 }, () => {
    console.log("Conectado al servidor. Escribe tus mensajes.");
  });

  rl.on("line", (input) => {
    if (input.trim().toLowerCase() === "salir") {
      client.end();
      rl.close();
    } else {
      client.write(input);
    }
  });

  client.on("data", (data) => console.log("Servidor:", data.toString()));
  client.on("end", () => console.log("Desconectado del servidor."));
}

// ejercicio6();


/*

EJERCICIO 7: Cliente que destruye el socket al fallar
*/
function ejercicio7() {
  const client = net.createConnection({ host: "localhost", port: 5000 });

  client.on("connect", () => client.write("Hola servidor"));

  client.on("error", (err) => {
    console.log("Error de conexión:", err.message);
    client.destroy();
    console.log("Conexión destruida");
  });

  client.on("end", () => console.log("Servidor cerró la conexión."));
}

// ejercicio7();


/*

EJERCICIO 8: Cliente con unref/ref para control de procesos
*/
function ejercicio8() {
  const client = net.createConnection({ host: "localhost", port: 5000 });

  client.unref(); // no bloquea finalización del proceso

  setTimeout(() => {
    client.ref(); // mantiene activo el proceso
    client.write("Reactivando socket con ref");
  }, 5000);

  client.on("data", (data) => console.log("Servidor:", data.toString()));
  client.on("end", () => console.log("Servidor cerró la conexión."));
}

// ejercicio8();


/*

EJERCICIO 9: Cliente que reconecta automáticamente
*/
function ejercicio9() {
  function conectar() {
    const client = net.createConnection({ host: "localhost", port: 5000 });

    client.on("connect", () => {
      console.log("Conectado al servidor.");
      client.write("Hola servidor!");
    });

    client.on("error", () => {
      console.log("Conexión fallida. Reintentando en 3 segundos...");
      setTimeout(conectar, 3000);
    });

    client.on("data", (data) => console.log("Servidor:", data.toString()));
  }

  conectar();
}

// ejercicio9();


/*

EJERCICIO 10: Cliente que detecta pérdida de conexión
- Cierra conexión si no hay datos en 10 segundos
*/
function ejercicio10() {
  const client = net.createConnection({ host: "localhost", port: 5000 }, () => {
    console.log("Conectado al servidor.");
    client.write("¿Sigues ahí, servidor?");
  });

  let timeoutId;

  function resetTimeout() {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      console.log("No hay datos del servidor");
      client.end();
    }, 10000);
  }

  resetTimeout();

  client.on("data", (data) => {
    console.log("Servidor:", data.toString());
    resetTimeout();
  });

  client.on("end", () => console.log("Servidor cerró la conexión."));
}

// ejercicio10();
