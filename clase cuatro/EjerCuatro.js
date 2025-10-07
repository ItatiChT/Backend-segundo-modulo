/* 
Ejercicio 4: ¿Existe tu perfil?
Consigna:
Verifica si existe el archivo perfil.json. Si no, créalo con un perfil básico.
Pista: Usa fs.existsSync().
*/

function verificarPerfil() {
  if (fs.existsSync(rutaPerfil)) {
    console.log("✅ El archivo perfil.json ya existe.");
  } else {
    const perfilBasico = {
      nombre: "Nuevo usuario",
      edad: 0,
      ciudadFavorita: "Desconocida",
    };
    fs.writeFileSync(rutaPerfil, JSON.stringify(perfilBasico, null, 2));
    console.log("📁 Archivo perfil.json creado con un perfil básico.");
  }
}

// verificarPerfil();
