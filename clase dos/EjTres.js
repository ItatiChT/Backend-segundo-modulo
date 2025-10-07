/*1.Dentro de la carpeta clase2, crea un archivo llamado datos.js que
contenga un objeto con información sobre un curso, similar a los ejemplos
anteriores.
2.Crea otro archivo llamado actividad3.js que importará los datos de
datos.js usando require().*/
// Objeto con info de un curso
let curso = {
  nombreCurso: "Backend con Node.js",
  duracion: "3 meses",
  temas: ["JavaScript", "Node.js", "Express", "MongoDB"]
};

// Exportamos
module.exports = curso;
