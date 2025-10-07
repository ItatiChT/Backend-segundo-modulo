/* 
Instrucciones:
- Crea un array de objetos que represente una lista de estudiantes.
- Cada estudiante debe tener las propiedades: nombre, edad, curso y notas (un array de números).
- Exporta este array usando module.exports.
*/

const estudiantes = [
  { nombre: "Ana", edad: 20, curso: "Backend", notas: [8, 9, 7, 10] },
  { nombre: "Luis", edad: 22, curso: "Frontend", notas: [6, 7, 8, 7] },
  { nombre: "María", edad: 19, curso: "Fullstack", notas: [9, 9, 10, 8] },
  { nombre: "Pedro", edad: 21, curso: "Backend", notas: [5, 6, 7, 6] }
];

module.exports = estudiantes;
