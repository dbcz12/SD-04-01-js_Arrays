const arr = [
    [0,1,2,3,4,5,6,7,8,9],
    [10,11,12,13,14,15,16,17,18,19],
    [20,21,22,23,24,25,26,27,28,29]
  ]
  
 // Type your code below this line!

console.log("Matriz original:");
console.log(arr);

// 1. Agregar un solo número a una fila existente
arr[0].push(105);
console.log(arr); //Despues de agregar 105

// 2. Agregar una fila completa de números
const nuevaFila = [30,31,32,33,34,35,36,37,38,39];
arr.push(nuevaFila);
console.log(arr); //Despues de agregar la nueva fila

// 3. Eliminar un solo número de una fila específica 
// Primero encontramos el índice del 15 en la fila 1 (segunda fila)
const indice24 = arr[2].indexOf(24);
arr[1].splice(indice24, 1);
console.log(arr); //Despues de eliminar el 24

// 4. Invertir una de las filas sin afectar a las demás
arr[1].reverse();
console.log(arr); // Despues de invertir la fila 1
