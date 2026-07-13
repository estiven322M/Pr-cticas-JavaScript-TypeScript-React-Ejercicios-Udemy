// -------------------
// Declaracion de dos constantes
// Typescript infiere automaticamente el tipo de dato (string)
// a partir del valor asignado

const primerNombre= 'Jhon';
const segundoNombre='Stivenson';


// -----------------------------------------------------------------------------
// Creación de una cadena utilizando un Template Literal.
//
// Los Template Literals se delimitan con comillas invertidas (`) y permiten:
//
// - Interpolar variables mediante la sintaxis ${}.
// - Escribir cadenas de texto en múltiples líneas.
// - Incluir expresiones de JavaScript o TypeScript.
//
// En este ejemplo se concatenan las variables primerNombre y segundoNombre
// para formar el nombre completo.
// -----------------------------------------------------------------------------
const nombreCompleto= `
    ${primerNombre} ${segundoNombre}
`;

console.log(nombreCompleto);
console.log(primerNombre);



