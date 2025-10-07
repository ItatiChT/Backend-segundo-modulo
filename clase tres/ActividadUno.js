/* 
Actividad 1: Registro de libros favoritos
Consigna:
Debes crear un programa que permita registrar libros favoritos en un archivo JSON.

Funciones:
1. Agregar un libro: Se debe agregar un libro a la lista de favoritos (solo el nombre).
2. Listar los libros: Muestra todos los libros registrados.

Pistas:
- Usa un archivo JSON para guardar los libros.
- Si el archivo no existe, comienza con un arreglo vacío.
*/

const fs = require("fs");
const rutaArchivo = "./libros.json";

function leerLibros() {
  if (!fs.existsSync(rutaArchivo)) return [];
  const data = fs.readFileSync(rutaArchivo, "utf8");
  return JSON.parse(data || "[]");
}

function guardarLibros(libros) {
  fs.writeFileSync(rutaArchivo, JSON.stringify(libros, null, 2));
}

function agregarLibro(nombre) {
  const libros = leerLibros();
  libros.push({ nombre });
  guardarLibros(libros);
  console.log(`Libro "${nombre}" agregado a favoritos.`);
}

function listarLibros() {
  const libros = leerLibros();
  console.log("📚 Libros favoritos:");
  libros.forEach((libro, i) => console.log(`${i + 1}. ${libro.nombre}`));
}

// Ejemplo de uso
// agregarLibro("El Principito");
// listarLibros();
