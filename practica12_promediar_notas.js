/*
Práctica 12: Promedio de Notas
Objetivo: Calcular el promedio de 5 notas y determinar si el estudiante aprueba o reprueba.
*/

// Muestra el título de la práctica
console.log("Práctica 12: Promedio de Notas");

// Arreglo para almacenar las notas
let notas = [];

// Variable para acumular la suma de las notas
let suma = 0;

// Entrada de notas del estudiante
for (let i = 0; i < 5; i++) {
    notas[i] = parseInt(prompt("Ingrese nota " + (i + 1)));
    suma += notas[i];
}

// Cálculo del promedio de las notas
let promedio = suma / notas.length;

// Variable para almacenar el estado final del estudiante
let estado;

// Determina si el estudiante aprueba o reprueba según el promedio
if (promedio >= 70) {
    estado = "APROBADO";
} else {
    estado = "REPROBADO";
}

// Muestra todas las notas ingresadas
console.log("Notas:");
for (let i = 0; i < notas.length; i++) {
    console.log(notas[i]);
}

// Muestra el promedio final
console.log("Promedio: " + promedio);

// Muestra el estado final del estudiante
console.log("Estado: " + estado);