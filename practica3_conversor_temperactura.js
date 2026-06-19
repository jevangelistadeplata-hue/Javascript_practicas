/*
Práctica 3: Conversor de Temperatura
Objetivo: Convertir grados Celsius a Fahrenheit.
*/

// Muestra el título de la práctica
console.log("Práctica 3: Conversor de Temperatura");

// Solicita la temperatura en grados Celsius
let celsius = parseInt(prompt("Ingrese temperatura en Celsius"));

// Convierte la temperatura de Celsius a Fahrenheit
let fahrenheit = (celsius * 9 / 5) + 32;

// Muestra los resultados en la consola
console.log("Celsius: " + celsius);
console.log("Fahrenheit: " + fahrenheit);