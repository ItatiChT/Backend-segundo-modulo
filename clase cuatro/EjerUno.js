/* 
Ejercicio 1: ¡Crea tu perfil digital!
Consigna:
Crea un archivo llamado perfil.json con tu información (nombre, edad, ciudad favorita)
usando el módulo fs y JSON.stringify.
*/

const fs = require("fs");
const rutaPerfil = "./perfil.json";

// --- Ejercicio 1 ---
function crearPerfil() {
  const perfil = {
    nombre: "Itatí",
    edad: 23,
    ciudadFavorita: "Jujuy",
  };

  fs.writeFileSync(rutaPerfil, JSON.stringify(perfil, null, 2));
  console.log("✅ Archivo perfil.json creado con tu información.");
}


