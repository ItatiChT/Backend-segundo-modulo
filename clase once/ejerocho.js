const readline = require('readline-sync');

const sujetos = ['El gato', 'Mi amigo', 'Una persona', 'El programador'];
const verbos = ['come', 'salta', 'piensa', 'escribe'];
const complementos = ['en la casa', 'sobre la mesa', 'una carta', 'muy rápido'];

const cantidad = readline.questionInt('¿Cuántas frases querés generar? ');

for (let i = 0; i < cantidad; i++) {
  const frase = `${sujetos[Math.floor(Math.random()*sujetos.length)]} ${verbos[Math.floor(Math.random()*verbos.length)]} ${complementos[Math.floor(Math.random()*complementos.length)]}.`;
  console.log(frase);
}
