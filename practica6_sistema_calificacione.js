/*
Práctica 6: Sistema de Calificaciones
Objetivo: Asignar una calificación en letras según la nota obtenida.
*/

// Muestra el título de la práctica
console.log("Práctica 6: Sistema de Calificaciones");

// Solicita la nota del estudiante y la convierte a entero
let nota = parseInt(prompt("Ingrese su nota"));

// Evalúa la nota y muestra la calificación correspondiente
if (nota >= 90) {
    console.log("A");
} else if (nota >= 80) {
    console.log("B");
} else if (nota >= 70) {
    console.log("C");
} else if (nota >= 60) {
    console.log("D");
} else {
    console.log("F");
}