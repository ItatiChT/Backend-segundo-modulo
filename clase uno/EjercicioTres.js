/*Ejercicio 3: Ordenando números

Crea una función que reciba un array de números y devuelva un nuevo
array con los números ordenados de menor a mayor.
Consigna:
• Usa el método sort().*/

// Función que recibe un array y devuelve uno nuevo ordenado
function ordenarNumeros(numeros) {
  // Usamos slice() para copiar el array y no modificar el original
  let copia = numeros.slice();

  // sort con función de comparación numérica
  copia.sort((a, b) => a - b);

  return copia;
}

// Ejemplo de uso
let lista = [10, 2, 35, 1, 99, 7];
console.log(ordenarNumeros(lista)); 
// [1, 2, 7, 10, 35, 99]

console.log(lista); 
// [10, 2, 35, 1, 99, 7]  (se mantiene igual, porque trabajamos con copia)
