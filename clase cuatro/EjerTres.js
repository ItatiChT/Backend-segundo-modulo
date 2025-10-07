/* 
Ejercicio 3: ¡Actualiza tu estilo!
Consigna:
Agrega un nuevo atributo 'hobby' a tu perfil y guarda los cambios.
*/

function actualizarPerfil() {
  if (!fs.existsSync(rutaPerfil)) {
    console.log("❌ No existe perfil.json. Crea uno primero.");
    return;
  }

  const data = fs.readFileSync(rutaPerfil, "utf-8");
  const perfil = JSON.parse(data);
  perfil.hobby = "Patinar";

  fs.writeFileSync(rutaPerfil, JSON.stringify(perfil, null, 2));
  console.log("✨ Perfil actualizado con nuevo hobby.");
}

