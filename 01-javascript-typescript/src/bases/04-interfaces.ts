// ------------------------------------
// 04- Interfaces
//
// Una interfaz (interface) define la estructura que debe cumplir un objeto
//
// No crea objetos ni genera código en JavaScript cuando se compila
// Su propósito es proporcionar seguridad de tipos durante el desarrollo
// 
// Convención:
// Los nombres de las interfaces se escriben en PascalCase,
// es decir, cada palabra comienza con mayúscula
// ---------------------------------------------

// ------------------------------------------
// Definición de la interfaz Persona
//
// Toda variable declarada con este tipo deberá contener:
// -primerNombre
// -segundoNombre
// - edad
// La propiedad direccion es opcional gracias al operador ?

interface Persona{
    primerNombre: string; // tipo primitivo string
    segundoNombre: string;
    edad:number;

    // la propiedad puede existir o no
    direccion?:{  // quiere decir que es opcional este objeto
        codigoPostal: String;
        ciudad: String;
    }

}

// ---------------------------------
// Creación de un objeto que implementa la interfaz Persona
//
// TypeScript verificará automáticamente que todas las propiedades obligatorias existan
// y que sean del tipo correcto

const persona: Persona=
{
    primerNombre: 'Jhon',
    segundoNombre: 'Méndez',
    edad:31,
    direccion:{
        codigoPostal:'12345', 
        ciudad:'Bogota'
    }
    
    
};


// ----------------------------------------------
// Como la propiedad dirección es opcional,
// este objeto también cumple con la interfaz
// ----------------------------------------------

const persona2: Persona={
    primerNombre: "Pepe",
    segundoNombre: "Viejo loco",
    edad: 250
}


// -----------------------------------
// Acceso a las propiedades
//
// Gracias a la interfaz, el editor conoce exactamente
// que propiedades existen

console.log(persona.primerNombre);
console.log(persona.edad);

// -----------------------------------------
// Optional Chaining (?)
//
// Como dirección puede no existir,
// es recomendable acceder utilizando ?, para evitar errores
// ----------------------------------------
console.log(persona2.direccion?.ciudad);


// ---------- BUENA PRACTICA ---------------------
// La dirección tiene su propia responsabilidad
// por lo tanto es buena practica hacer una interfaz independiente
// -----------------------------------

interface Direccion{
    codigoPostal:number;
    ciudad:string;
}

// -----------
interface Persona3{
    primerNombre:string;
    segundoNombre:string;
    edad:number;
    direccion?: Direccion;
}

// ---------------REUTILIZACION---------------

const direccionEmpresa :Direccion={
    codigoPostal:54001,
    ciudad:'Cúcuta'
};

const direccionCasa: Direccion = {
    codigoPostal:678960,
    ciudad: 'Armenia'
};
