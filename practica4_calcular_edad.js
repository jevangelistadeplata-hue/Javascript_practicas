/*
Práctica 4: Cálculo de Edad
Objetivo: Calcular la edad de una persona usando el año actual y el año de nacimiento.
*/

// Muestra el título de la práctica
console.log("Práctica 4: Cálculo de Edad");

// Solicita el año actual al usuario y lo convierte a número entero
let actual = parseInt(prompt("Año actual"));

// Solicita el año de nacimiento al usuario y lo convierte a número entero
let nacimiento = parseInt(prompt("Año de nacimiento"));

// Calcula la edad restando el año de nacimiento al año actual
let edad = actual - nacimiento;

// Muestra el resultado de la edad en la consola
console.log("Edad: " + edad);