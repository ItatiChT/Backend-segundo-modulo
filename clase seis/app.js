/* 
====================================
EJERCICIO 1: ¡Personaliza tu saludo con Node.js!
Consigna:
- Usa una variable de entorno llamada GREETING para definir el tipo de saludo.
- El nombre del usuario se pasa como argumento desde la línea de comandos.
- Si no se proporciona ninguno, usar valores predeterminados.
*/

require("dotenv").config();

function ejercicio1() {
  const saludo = process.env.GREETING || "Hola";
  const nombre = process.argv[2] || "Invitado";

  console.log(`${saludo}, ${nombre}! Bienvenido a Node.js 🌟`);
}

// ejercicio1();


/* 
====================================
EJERCICIO 2: Descubre tu entorno de trabajo
Consigna:
- Muestra la plataforma del sistema operativo y el directorio actual.
*/

function ejercicio2() {
  console.log("🖥️ Plataforma:", process.platform);
  console.log("📂 Directorio actual:", process.cwd());
}

// ejercicio2();


/* 
====================================
EJERCICIO 3: ¡Sumemos dos números!
Consigna:
- Usa readline para pedir dos números y mostrar la suma.
*/

const readline = require("readline");

function ejercicio3() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question("Ingrese el primer número: ", (num1) => {
    rl.question("Ingrese el segundo número: ", (num2) => {
      const suma = Number(num1) + Number(num2);
      console.log(`La suma es: ${suma}`);
      console.log("✅ Gracias por usar el programa.");
      rl.close();
    });
  });
}

// ejercicio3();


/* 
====================================
EJERCICIO 4: Mensaje de despedida personalizado
Consigna:
- Usa una variable de entorno START_MESSAGE para mostrar un saludo inicial.
- Pregunta el nombre y despídete con un mensaje personalizado.
*/

function ejercicio4() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const saludoInicial = process.env.START_MESSAGE || "¡Hola!";
  console.log(saludoInicial);

  rl.question("¿Cuál es tu nombre? ", (nombre) => {
    console.log(`👋 ¡Hasta luego, ${nombre}! Fue un gusto charlar contigo.`);
    rl.close();
  });
}

// ejercicio4();


/* 
====================================
EJERCICIO 5: Convierte temperaturas como un profesional
Consigna:
- Usa una variable de entorno WELCOME_MESSAGE para mostrar un mensaje inicial.
- Convierte grados Celsius a Fahrenheit.
- Despídete del usuario al final.
*/

function ejercicio5() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const bienvenida =
    process.env.WELCOME_MESSAGE || "¡Bienvenido al conversor de temperaturas! 🌡️";
  console.log(bienvenida);

  rl.question("Ingrese la temperatura en grados Celsius: ", (celsius) => {
    const fahrenheit = (Number(celsius) * 9) / 5 + 32;
    console.log(`${celsius}°C equivalen a ${fahrenheit.toFixed(2)}°F.`);
    console.log("👋 ¡Gracias por usar el conversor!");
    rl.close();
  });
}

// ejercicio5();


/* 
====================================
EJERCICIO 6 (Extra): Explora métodos de readline
Consigna:
- Usa rl.setPrompt() y el evento 'line' para leer palabras y mostrarlas en mayúsculas.
- Finaliza cuando el usuario escriba "salir".
*/

function ejercicio6() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.setPrompt("👉 Escribe una palabra (o 'salir' para terminar): ");
  rl.prompt();

  rl.on("line", (input) => {
    if (input.trim().toLowerCase() === "salir") {
      console.log("👋 ¡Hasta pronto!");
      rl.close();
    } else {
      console.log(`🔠 En mayúsculas: ${input.toUpperCase()}`);
      rl.prompt();
    }
  });
}

