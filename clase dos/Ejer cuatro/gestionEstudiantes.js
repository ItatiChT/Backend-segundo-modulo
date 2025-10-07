/* 
Instrucciones:
- Importa el array desde estudiantes.js.
- Muestra en la consola los nombres de todos los estudiantes.
- Calcula y muestra el promedio de notas de un estudiante específico.
- Agrega un nuevo estudiante al array y muestra el array actualizado en formato JSON.
*/

const estudiantes = require("./estudiantes");

// Mostrar los nombres de todos los estudiantes
console.log("Nombres de los estudiantes:");
estudiantes.forEach(est => console.log(`- ${est.nombre}`));

// Calcular el promedio de notas de un estudiante específico
const nombreBuscado = "María";
const estudiante = estudiantes.find(est => est.nombre === nombreBuscado);

if (estudiante) {
  const promedio = estudiante.notas.reduce((acc, n) => acc + n, 0) / estudiante.notas.length;
  console.log(`\nPromedio de notas de ${nombreBuscado}: ${promedio.toFixed(2)}`);
} else {
  console.log(`\nNo se encontró al estudiante ${nombreBuscado}`);
}

// Agregar un nuevo estudiante
const nuevoEstudiante = {
  nombre: "Lucía",
  edad: 23,
  curso: "Data Science",
  notas: [9, 8, 10, 9]
};

estudiantes.push(nuevoEstudiante);

// Mostrar el array actualizado en formato JSON
console.log("\nLista actualizada de estudiantes:");
console.log(JSON.stringify(estudiantes, null, 2));
