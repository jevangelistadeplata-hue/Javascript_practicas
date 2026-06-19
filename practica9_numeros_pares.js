/*
Práctica 9: Números Pares
Objetivo: Mostrar los números pares del 1 al 100.
*/

// Muestra el título de la práctica
console.log("Práctica 9: Números Pares");

// Recorre los números del 1 al 100
for (let i = 1; i <= 100; i++) {

    // Verifica si el número es par (divisible entre 2)
    if (i % 2 === 0) {
        console.log(i);
    }
}