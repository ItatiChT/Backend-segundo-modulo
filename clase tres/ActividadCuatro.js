/* 
Actividad 4: Control de inventario
Consigna:
Crea un programa que permita:
1. Agregar un producto con su nombre y cantidad disponible.
2. Listar los productos.
3. Actualizar la cantidad de un producto.

Pistas:
- Usa un archivo JSON para guardar los productos.
- Si el archivo no existe, comienza con un arreglo vacío.
- Cada producto debe tener un ID único.
*/

const fs = require("fs");
const rutaArchivo = "./inventario.json";

function leerProductos() {
  if (!fs.existsSync(rutaArchivo)) return [];
  const data = fs.readFileSync(rutaArchivo, "utf8");
  return JSON.parse(data || "[]");
}

function guardarProductos(productos) {
  fs.writeFileSync(rutaArchivo, JSON.stringify(productos, null, 2));
}

function agregarProducto(nombre, cantidad) {
  const productos = leerProductos();
  const nuevo = { id: Date.now(), nombre, cantidad };
  productos.push(nuevo);
  guardarProductos(productos);
  console.log(`Producto "${nombre}" agregado con cantidad ${cantidad}.`);
}

function listarProductos() {
  const productos = leerProductos();
  console.log("📦 Productos en inventario:");
  productos.forEach(p => console.log(`ID: ${p.id} | ${p.nombre} (${p.cantidad})`));
}

function actualizarCantidad(id, nuevaCantidad) {
  const productos = leerProductos();
  const producto = productos.find(p => p.id === id);
  if (!producto) return console.log("Producto no encontrado.");
  producto.cantidad = nuevaCantidad;
  guardarProductos(productos);
  console.log(`Cantidad actualizada: "${producto.nombre}" ahora tiene ${nuevaCantidad}.`);
}
