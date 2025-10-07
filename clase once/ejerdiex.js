const readline = require('readline-sync');

const preguntas = [
  { q: '¿Capital de Francia?', a: 'paris' },
  { q: '¿Resultado de 5 * 2?', a: '10' },
  { q: '¿Lenguaje que usamos en Node.js?', a: 'javascript' }
];

let aciertos = 0;

for (const p of preguntas) {
  const respuesta = readline.question(p.q + ' ').toLowerCase();
  if (respuesta === p.a) {
    console.log('Correcto');
    aciertos++;
  } else {
    console.log('Incorrecto');
  }
}

console.log(`Puntaje final: ${aciertos}/${preguntas.length}`);
