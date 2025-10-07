/* 
Ejercicio 2: Descubre tu perfil
Consigna:
Lee el archivo perfil.json y muestra la información en la consola.
Pista: Usa fs.readFile con la codificación 'utf-8'.
*/

function mostrarPerfil() {
  fs.readFile(rutaPerfil, "utf-8", (err, data) => {
    if (err) {
      console.error("❌ Error al leer el archivo:", err.message);
      return;
    }
    const perfil = JSON.parse(data);
    console.log("📘 Tu perfil:");
    console.log(perfil);
  });
}

