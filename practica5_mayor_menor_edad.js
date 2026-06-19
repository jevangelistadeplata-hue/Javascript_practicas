/*
Práctica 5: Mayor o Menor de Edad
Objetivo: Determinar si una persona es mayor o menor de edad.
*/

// Muestra el título de la práctica
console.log("Práctica 5: Mayor o Menor de Edad");

// Solicita la edad del usuario y la convierte a entero
let edad = parseInt(prompt("Ingrese su edad"));

// Evalúa la edad y muestra el resultado correspondiente
if (edad >= 18) {
    console.log("Mayor de edad");
} else {
    console.log("Menor de edad");
}