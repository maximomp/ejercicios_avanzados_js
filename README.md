# Ejercicios Avanzados JS

**Máster en Ciberseguridad**

## Bases tecnológicas: Desarrollo web JavaScript

### Módulo 5 - Ejercicios avanzados

---

## Instrucciones Generales

- Crea un repositorio llamado `ejercicios_avanzados_js` en tu cuenta de GitHub.
- Trabaja en él creando un archivo por cada ejercicio (ejemplo: `ejercicio1.js`).
- Si un ejercicio tiene varios apartados, usa comentarios para diferenciarlos.
- Puedes consultar dudas y compartirlas en el foro. Un mismo ejercicio puede tener varias soluciones.
- Cuando los completes, envíalos a desarrollowebfp@thepower.education con el asunto "Ejercicios Avanzados JS - Vuestro Nombre".

### Consideraciones

- En ejercicios con funciones, valora la opción de abstraer la función para que acepte cualquier entrada similar.
- Por ejemplo, si se pide una función que sume los números de un array, debe funcionar con cualquier array de números.

---

## Ejercicio 1: Categorías de películas únicas

**Recorre el array de películas usando `for...of`, genera un nuevo array con las categorías únicas e imprime el resultado.**

> Ayuda: Puedes usar `.includes()` para filtrar categorías repetidas.

```js
const movies = [
  {
    title: "Bracula: Condemor II",
    duration: 192,
    categories: ["comedia", "aventura"],
  },
  {
    title: "Spider-Man: No Way Home",
    duration: 122,
    categories: ["aventura", "acción"],
  },
  {
    title: "The Voices",
    duration: 223,
    categories: ["comedia", "thriller"],
  },
  {
    title: "Shrek",
    duration: 111,
    categories: ["comedia", "aventura", "animación"],
  },
];
```

---

## Ejercicio 2: Media de volumen de sonidos favoritos

**Usa `for...of` y `for...in` para calcular la media del volumen de todos los sonidos favoritos de los usuarios.**

```js
const users = [
  {
    name: "Alberto",
    favoritesSounds: {
      waves: { format: "mp3", volume: 50 },
      rain: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Antonio",
    favoritesSounds: {
      waves: { format: "mp3", volume: 30 },
      shower: { format: "ogg", volume: 55 },
      train: { format: "mp3", volume: 60 },
    },
  },
  {
    name: "Santiago",
    favoritesSounds: {
      shower: { format: "mp3", volume: 50 },
      train: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Laura",
    favoritesSounds: {
      waves: { format: "mp3", volume: 67 },
      wind: { format: "ogg", volume: 35 },
      firecamp: { format: "mp3", volume: 60 },
    },
  },
];
```

---

## Ejercicio 3: Conteo de sonidos favoritos

**Usa `for...of` y `for...in` para contar cuántas veces ha sido cada sonido agregado como favorito por los usuarios.**

```js
const users = [
  {
    name: "Alberto",
    favoritesSounds: {
      waves: { format: "mp3", volume: 50 },
      rain: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Antonio",
    favoritesSounds: {
      waves: { format: "mp3", volume: 30 },
      shower: { format: "ogg", volume: 55 },
      train: { format: "mp3", volume: 60 },
    },
  },
  {
    name: "Santiago",
    favoritesSounds: {
      shower: { format: "mp3", volume: 50 },
      train: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Laura",
    favoritesSounds: {
      waves: { format: "mp3", volume: 67 },
      wind: { format: "ogg", volume: 35 },
      firecamp: { format: "mp3", volume: 60 },
    },
  },
];
```

---

## Ejercicio 4: Buscar y eliminar elementos en arrays

### 1. Buscar índice de un elemento

**Crea una función `findArrayIndex` que reciba un array de textos y un texto, y devuelva la posición del array donde el valor sea igual al texto.**

```js
function findArrayIndex(array, text) {
  // Tu código aquí
}

const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];
```

### 2. Eliminar elemento usando el índice

**Crea una función `removeItem` que, usando `findArrayIndex`, elimine el elemento del array y retorne el nuevo array.**

---

## Ejercicio 5: Simular tirada de dado

**Crea una función `rollDice()` que reciba el número de caras y retorne el resultado de una tirada aleatoria.**

> Ayuda: Investiga la función `Math.random()` de JavaScript.

---

## Ejercicio 6: Intercambiar elementos de un array

**Crea una función `swap` que reciba un array y dos índices, e intercambie los valores de esos índices.**

```js
const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];
```
