/* 
Actividad 3: Registro de tareas pendientes
Consigna:
Crea un programa que permita:
1. Agregar una tarea con su descripción.
2. Listar las tareas.
3. Eliminar una tarea por su ID.

Pistas:
- Usa un archivo JSON para guardar las tareas.
- Si el archivo no existe, comienza con un arreglo vacío.
*/

const fs = require("fs");
const rutaArchivo = "./tareas.json";

function leerTareas() {
  if (!fs.existsSync(rutaArchivo)) return [];
  const data = fs.readFileSync(rutaArchivo, "utf8");
  return JSON.parse(data || "[]");
}

function guardarTareas(tareas) {
  fs.writeFileSync(rutaArchivo, JSON.stringify(tareas, null, 2));
}

function agregarTarea(descripcion) {
  const tareas = leerTareas();
  const nueva = { id: Date.now(), descripcion };
  tareas.push(nueva);
  guardarTareas(tareas);
  console.log(`Tarea agregada: "${descripcion}"`);
}

function listarTareas() {
  const tareas = leerTareas();
  console.log("📝 Tareas pendientes:");
  tareas.forEach(t => console.log(`ID: ${t.id} | ${t.descripcion}`));
}

function eliminarTarea(id) {
  let tareas = leerTareas();
  const antes = tareas.length;
  tareas = tareas.filter(t => t.id !== id);
  guardarTareas(tareas);
  if (tareas.length < antes) console.log("Tarea eliminada correctamente.");
  else console.log("No se encontró tarea con ese ID.");
}


