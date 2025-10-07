/*Ejercicio 4: Contando vocales 🅰️🅾️
Crea una función que reciba una cadena de texto y devuelva cuántas
vocales contiene.
Consigna:
• Usa un bucle for y condicionales.
• Considera vocales mayúsculas y minúsculas (a, e, i, o, u).*/

function contarVocales(texto) {
  let contador = 0;
  let vocales = "aeiouAEIOU"; // incluimos minúsculas y mayúsculas

  // Recorremos caracter por caracter
  for (let i = 0; i < texto.length; i++) {
    let caracter = texto[i];
    if (vocales.includes(caracter)) {
      contador++;
    }
  }

  return contador;
}

// Ejemplo de uso
console.log(contarVocales("Hola Mundo"));     // 4 (o, a, u, o)
console.log(contarVocales("BACKEND Curso")); //  4 (A, E, u, o)
