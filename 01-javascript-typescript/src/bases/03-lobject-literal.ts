// se crea un objeto de tipo literal
// un objeto literal es una colección de pares clave-valor que permite agrupar
// información relacionada en una sola estructura
// En este caso, la propiedad "direccion" también es un objeto, por lo que
// persona, tiene un objeto anidado
const persona=
{
    nombre: 'Jhon Méndez',
    edad:31,
    direccion:{
        codigoPostal:'ABC123',
        ciudad: 'Armenia'
    },
    
};

// ----------- Operador SPREAD(...)
// El operador Spread permite expandir las propiedades de un objeto para crear un nuevo objeto
// IMPORTANTE:
// - Se crea un nuevo objeto en memoria
// - Las propiedades del primer nivel (nombre, edad) se copian
// - Las propiedades que también son objetos o arreglos NO se copian
//   completamente; unicamente se copia su referencia.
// Este tipo de copia se conoce como "copia superficial"
const spiderman= {...persona}


// ---------------------------------------
// structuredClone()
// Crea una copia completamente independientemente del objeto
// A diferencia del objeto Spread:
// - copia tambien los objetos anidados
// - copia arreglos
// - copia estructuras complejas compatibles
// Este proceso recibe el nombre de "copia profunda"
const spiderman1=structuredClone(persona);

// -----------------------------------
// Se modifican algunas propiedades del objeto creado con Spread
// Nombre y edad NO afectan al objeto original porque son propiedades
// primitivas (String y number)
spiderman.nombre='Mendez';
spiderman.edad=22;


// ------------------------------------------
// Como Spread realizó únicamente una copia superficial, tanto persona
// como spiderman comparten el mismo objetos "direccion"
// Por esta razón, al modificar la ciudad desde spiderman,
// también cambia dentro del objeto persona
// ---------------------------------------
spiderman.direccion.ciudad='Cali';

// -------------------------------------------
// Ahora modificamos el objeto creado con struturedClone()
// En este caso la modificacion NO afecta al objeto original
// ya que todos los objetos internos fueron copiados completamente
spiderman1.nombre='Miles Morales';
spiderman1.direccion.ciudad='Nueva York';

// ---------------------------------------
// Se imprimen los tres objetos para comparar sus diferencias
// ---------------------------------------
console.log('Objeto original');
console.log(persona);

console.log('--------------------------------');

console.log('Copia de Spread');
console.log(spiderman);

console.log('----------------------');
console.log('Copia con structuredClone');
console.log(spiderman1);


// -------------------------------------------------
// Compración de referencias
//
// El operador === compara si dos variables apuntan exactamente al mismo objeto en memoria
// --------------------------------------------------

// Son objetos diferentes
console.log(persona===spiderman); //false

// Tambien son objetos diferentes
console.log(persona === spiderman1); // false

// Con Spread la propiedad "direccion" sigue apuntando al mismo objeto interno
console.log(persona.direccion === spiderman.direccion) // true

// Con structuredClone() se crea un nuevo objeto direccion
console.log(persona.direccion === spiderman1.direccion) // false


