/*
Práctica 7: Día de la Semana con Switch
Objetivo: Mostrar el nombre del día de la semana según un número del 1 al 7.
*/

// Muestra el título de la práctica
console.log("Práctica 7: Día de la Semana con Switch");

// Solicita un número del 1 al 7
let dia = parseInt(prompt("Ingrese número 1-7"));

// Evalúa el número ingresado y muestra el día correspondiente
switch (dia) {
    case 1: console.log("Lunes"); break;
    case 2: console.log("Martes"); break;
    case 3: console.log("Miércoles"); break;
    case 4: console.log("Jueves"); break;
    case 5: console.log("Viernes"); break;
    case 6: console.log("Sábado"); break;
    case 7: console.log("Domingo"); break;
    default: console.log("Inválido");
}