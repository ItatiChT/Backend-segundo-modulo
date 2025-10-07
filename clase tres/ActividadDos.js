/* 
Actividad 2: Seguimiento de series de televisión
Consigna:
Crea un programa que permita:
1. Registrar una serie con su nombre y cantidad de temporadas.
2. Listar las series registradas.
3. Actualizar las temporadas de una serie.

Pistas:
- Usa un archivo JSON para almacenar la información.
- Si el archivo no existe, comienza con un arreglo vacío.
- Usa fs.existsSync() para comprobar si el archivo existe.
*/

const fs = require("fs");
const rutaArchivo = "./series.json";

function leerSeries() {
  if (!fs.existsSync(rutaArchivo)) return [];
  const data = fs.readFileSync(rutaArchivo, "utf8");
  return JSON.parse(data || "[]");
}

function guardarSeries(series) {
  fs.writeFileSync(rutaArchivo, JSON.stringify(series, null, 2));
}

function registrarSerie(nombre, temporadas) {
  const series = leerSeries();
  series.push({ nombre, temporadas });
  guardarSeries(series);
  console.log(`Serie "${nombre}" registrada con ${temporadas} temporadas.`);
}

function listarSeries() {
  const series = leerSeries();
  console.log("📺 Series registradas:");
  series.forEach((s, i) => console.log(`${i + 1}. ${s.nombre} (${s.temporadas} temporadas)`));
}

function actualizarTemporadas(nombre, nuevasTemporadas) {
  const series = leerSeries();
  const serie = series.find(s => s.nombre === nombre);
  if (!serie) return console.log("Serie no encontrada.");
  serie.temporadas = nuevasTemporadas;
  guardarSeries(series);
  console.log(`Serie "${nombre}" actualizada a ${nuevasTemporadas} temporadas.`);
}

