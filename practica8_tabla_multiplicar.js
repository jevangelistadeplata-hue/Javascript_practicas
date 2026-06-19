/*
Práctica 8: Tabla de Multiplicar
Objetivo: Mostrar la tabla de multiplicar de un número del 1 al 10.
*/

// Muestra el título de la práctica
console.log("Práctica 8: Tabla de Multiplicar");

// Solicita un número al usuario
let numero = parseInt(prompt("Ingrese un número"));

// Genera y muestra la tabla de multiplicar del número ingresado
for (let i = 1; i <= 10; i++) {
    console.log(numero + " x " + i + " = " + (numero * i));
}