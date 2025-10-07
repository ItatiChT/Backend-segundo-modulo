/* 
Ejercicio 6: Tu lista de metas
Consigna:
Crea un archivo metas.json con una lista vacía y luego agrega metas como:
"Aprender Node.js" y "Viajar a Japón".
*/

const rutaMetas = "./metas.json";

function gestionarMetas() {
  let metas = [];

  if (fs.existsSync(rutaMetas)) {
    const data = fs.readFileSync(rutaMetas, "utf-8");
    metas = JSON.parse(data);
  }

  metas.push("Aprender Node.js", "Viajar a Japón");

  fs.writeFileSync(rutaMetas, JSON.stringify(metas, null, 2));
  console.log("🎯 Metas actualizadas en metas.json");
}

// gestionarMetas();
