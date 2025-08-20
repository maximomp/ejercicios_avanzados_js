// Ejercicio 5: Simular tirada de dado
function rollDice(faces) {
  return Math.floor(Math.random() * faces) + 1;
}

console.log(rollDice(6)); // Número aleatorio entre 1 y 6
console.log(rollDice(20)); // Número aleatorio entre 1 y 20
