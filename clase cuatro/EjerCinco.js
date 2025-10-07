/* 
Ejercicio 5: ¡Despídete de tu perfil!
Consigna:
Elimina el archivo perfil.json si existe. Usa fs.unlink().
*/

function eliminarPerfil() {
  if (fs.existsSync(rutaPerfil)) {
    fs.unlink(rutaPerfil, (err) => {
      if (err) throw err;
      console.log("🗑️ Archivo perfil.json eliminado correctamente.");
    });
  } else {
    console.log("⚠️ No existe el archivo perfil.json para eliminar.");
  }
}

// eliminarPerfil();
