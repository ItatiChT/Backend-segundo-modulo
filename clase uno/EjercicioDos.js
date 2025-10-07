/*Ejercicio 2: El menú del día 🍽️
Escribe una función que reciba un objeto con platos y precios, y devuelva
los platos cuyo precio sea menor a $20.
Consigna:
• Usa un bucle for...in.
• Usa objetos y arrays.*/
// Función que recibe un objeto con platos y precios
function menuDelDia(menu) {
  let platosBaratos = []; // array donde vamos a guardar los platos < $20

  // Recorremos el objeto con for...in
  for (let plato in menu) {
    if (menu[plato] < 20) {
      platosBaratos.push(plato); // guardamos solo el nombre del plato
    }
  }

  return platosBaratos;
}

// Ejemplo de uso
let menu = {
  "Ensalada": 15,
  "Pizza": 25,
  "Sopa": 12,
  "Hamburguesa": 30,
  "Tarta": 18
};

console.log(menuDelDia(menu)); 
// 👉 ["Ensalada", "Sopa", "Tarta"]
