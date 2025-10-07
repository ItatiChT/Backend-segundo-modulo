/*1.En la misma carpeta clase2, crea un nuevo archivo llamado
actividad2.js.
2.Crea un objeto en JavaScript que represente a un estudiante con las
siguientes propiedades: nombre, edad, curso, notas (un array de
números).
*/
// Creamos el objeto estudiante
let estudiante = {
  nombre: "Itatí",
  edad: 23,
  curso: "Backend",
  notas: [9, 8, 10, 7]
};

// Convertimos a cadena JSON
let estudianteJSON = JSON.stringify(estudiante);
console.log("Objeto convertido a JSON:", estudianteJSON);

// Convertimos de nuevo a objeto
let estudianteObjeto = JSON.parse(estudianteJSON);
console.log("Objeto reconvertido:", estudianteObjeto);
