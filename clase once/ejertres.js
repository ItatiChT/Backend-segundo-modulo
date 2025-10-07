const readline = require('readline-sync');

const a = readline.questionFloat('Ingresá el primer número: ');
const b = readline.questionFloat('Ingresá el segundo número: ');
const operacion = readline.question('Elegí operación (+, -, *, /): ');

let resultado;
switch (operacion) {
  case '+': resultado = a + b; break;
  case '-': resultado = a - b; break;
  case '*': resultado = a * b; break;
  case '/': resultado = b !== 0 ? a / b : 'No se puede dividir por 0'; break;
  default: resultado = 'Operación inválida';
}
console.log('Resultado:', resultado);
