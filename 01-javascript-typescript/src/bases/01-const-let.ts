// --------------------------------
// Declaracion de constante
// Typescript infiere automaticamente el tipo de dato a partir del valor asignado
// como es constante de tipo literal, el compilador infiere el valor especifico asignado
const primerNombre='Jhon'; 


// ----------------------
// Declaracion de constante espcificando explicitamente el tipo de dato
// en este caso se utiliza una anotacion tipo (type annotation) para
// indicar que la variable debe almacenar un valor de tipo string
const segundoNombre: string='Stivenson'; 


// -------------------
// El metodo include() pertenece al objeto String
// verifica si la cadena contiene el texto indicado y retorna un valor booleano

const tieneLetra=segundoNombre.includes('s'); // método String

// ---------------
// Imprime el objeto utilizando la sintaxis abreviada (Property Shorthand)
// El resultado quedara con la forma {tieneLetra: false}
// Esta tecnica facilita identificar el nombre de la variable junto con su valor
// bueno para depurar codigo
console.log(primerNombre,segundoNombre);
console.log({tieneLetra});


