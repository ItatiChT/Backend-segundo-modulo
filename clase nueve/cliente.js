/**
 * CLIENTE TCP: DESAFÍOS 1 AL 7
 * Puerto: 5000
 * Autor: [Tu nombre]
 */

const net = require("net");
const readline = require("readline");

/*==============================
DESAFÍO 1: Reconexión Automática
==============================*/
function desafio1() {
  function conectar() {
    const client = net.createConnection({ host: "localhost", port: 5000 });

    client.on("connect", () => {
      console.log("Conectado al servidor.");
      client.write("¡Hola, servidor!");
    });

    client.on("data", (data) => console.log("Servidor:", data.toString()));

    client.on("close", () => {
      console.log("Conexión cerrada. Reintentando en 3 segundos...");
      setTimeout(conectar, 3000);
    });

    client.on("error", (err) => console.log("Error:", err.message));
  }

  conectar();
}
// desafio1();


/*==============================
DESAFÍO 2: Pausa y Reanudación de Datos
==============================*/
function desafio2() {
  const client = net.createConnection({ host: "localhost", port: 5000 }, () => {
    console.log("Conectado al servidor.");
    client.write("Mensaje inicial");
  });

  client.on("data", (data) => console.log("Servidor:", data.toString()));

  // Pausar a los 3 segundos
  setTimeout(() => {
    console.log("Pausando recepción de datos por 5 segundos...");
    client.pause();
  }, 3000);

  // Reanudar a los 8 segundos
  setTimeout(() => {
    console.log("Reanudando recepción de datos.");
    client.resume();
  }, 8000);

  // Cerrar conexión a los 15 segundos
  setTimeout(() => {
    client.end();
    console.log("Conexión finalizada.");
  }, 15000);
}
// desafio2();


/*==============================
DESAFÍO 3: Timeout y destrucción de conexión
==============================*/
function desafio3() {
  const client = net.createConnection({ host: "localhost", port: 5000 }, () => {
    client.write("Mensaje inicial");
  });

  // Timeout de 10 segundos
  let timeoutId = setTimeout(() => {
    console.log("No se recibieron datos en 10 segundos. Destruyendo conexión.");
    client.destroy();
  }, 10000);

  client.on("data", (data) => {
    console.log("Servidor:", data.toString());
    clearTimeout(timeoutId); // Resetear timeout si llegan datos
  });

  client.on("error", (err) => console.log("Error:", err.message));
  client.on("close", () => console.log("Conexión cerrada."));
}
// desafio3();


/*==============================
DESAFÍO 4: Mensajes temporizados y cierre programado
==============================*/
function desafio4() {
  const client = net.createConnection({ host: "localhost", port: 5000 }, () => {
    client.write("Mensaje inicial");
  });

  client.on("data", (data) => console.log("Servidor:", data.toString()));

  // Enviar mensaje cada 5 segundos
  const intervalId = setInterval(() => client.write("Mensaje automático"), 5000);

  // Cerrar conexión tras 20 segundos
  setTimeout(() => {
    clearInterval(intervalId);
    client.end();
    console.log("Conexión cerrada tras 20 segundos.");
  }, 20000);
}
// desafio4();


/*==============================
DESAFÍO 5: Eventos y control de referencias
==============================*/
function desafio5() {
  const client = net.createConnection({ host: "localhost", port: 5000 }, () => {
    client.write("Mensaje inicial");
  });

  client.on("data", (data) => console.log("Servidor:", data.toString()));
  client.on("end", () => console.log("Servidor cerró la conexión."));
  client.on("close", () => console.log("Conexión cerrada."));
  client.on("error", (err) => console.log("Error:", err.message));

  // Permitir que Node termine tras 10 segundos
  setTimeout(() => {
    console.log("Aplicando client.unref()");
    client.unref();
  }, 10000);

  // Volver a mantener activo el proceso tras 15 segundos
  setTimeout(() => {
    console.log("Aplicando client.ref()");
    client.ref();
  }, 15000);

  // Cerrar conexión a los 20 segundos
  setTimeout(() => {
    client.end();
    console.log("Conexión finalizada.");
  }, 20000);
}
// desafio5();


/*==============================
DESAFÍO 6: Reintentos con máximo de fallos
==============================*/
function desafio6() {
  let intentosFallidos = 0;
  const maxIntentos = 5;

  function conectar() {
    const client = net.createConnection({ host: "localhost", port: 5000 });

    client.on("connect", () => {
      console.log("Conectado al servidor.");
      client.write("¡Hola, servidor!");
      intentosFallidos = 0; // Resetear intentos al conectar
    });

    client.on("data", (data) => console.log("Servidor:", data.toString()));

    client.on("close", () => {
      intentosFallidos++;
      if (intentosFallidos >= maxIntentos) {
        console.log("Se alcanzó el máximo de intentos fallidos. Abortando.");
      } else {
        console.log(`Conexión cerrada. Reintentando en 2 segundos... (${intentosFallidos})`);
        setTimeout(conectar, 2000);
      }
    });

    client.on("error", (err) => console.log("Error:", err.message));
  }

  conectar();
}
// desafio6();


/*==============================
DESAFÍO 7: Envío de comandos con validación y autodesconexión
==============================*/
function desafio7() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  const client = net.createConnection({ host: "localhost", port: 5000 }, () => {
    console.log("Conectado al servidor. Ingresa comandos tipo CMD_...");
  });

  client.on("data", (data) => {
    const msg = data.toString();
    console.log("Servidor:", msg);
    if (msg.trim() === "EXIT") {
      console.log("Servidor indicó salida. Cerrando conexión...");
      client.end();
      rl.close();
    }
  });

  rl.on("line", (input) => {
    const cmdRegex = /^CMD_\w+$/;
    if (!cmdRegex.test(input.trim())) {
      console.log("Comando inválido. Debe empezar con CMD_ y solo letras, números o guion bajo.");
    } else {
      client.write(input.trim());
    }
  });

  client.on("close", () => rl.close());
  client.on("error", (err) => console.log("Error:", err.message));
}

// desafio7();
