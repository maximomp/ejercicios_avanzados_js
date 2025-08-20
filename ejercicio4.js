// Ejercicio 4: Buscar y eliminar elementos en arrays
function findArrayIndex(array, text) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === text) {
      return i;
    }
  }
  return -1;
}

function removeItem(array, text) {
  const index = findArrayIndex(array, text);
  if (index !== -1) {
    array.splice(index, 1);
  }
  return array;
}

// Ejemplos
const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

// Ejemplo 1: Buscar índice
console.log(findArrayIndex(mainCharacters, "Han Solo")); // 2
console.log(findArrayIndex(mainCharacters, "Rey")); // 4
console.log(findArrayIndex(mainCharacters, "Yoda")); // -1

// Ejemplo 2: Eliminar elemento
console.log(removeItem([...mainCharacters], "Leia")); // ["Luke", "Han Solo", "Chewbacca", "Rey", "Anakin", "Obi-Wan"]
console.log(removeItem([...mainCharacters], "Luke")); // ["Leia", "Han Solo", "Chewbacca", "Rey", "Anakin", "Obi-Wan"]
console.log(removeItem([...mainCharacters], "Obi-Wan")); // ["Luke", "Leia", "Han Solo", "Chewbacca", "Rey", "Anakin"]
console.log(removeItem([...mainCharacters], "Yoda")); // ["Luke", "Leia", "Han Solo", "Chewbacca", "Rey", "Anakin", "Obi-Wan"]
