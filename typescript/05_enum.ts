console.log("Enumeraciones en TypeScript: ");
enum Color{
    Rojo="Rojo",
    Verde="Verde",
    Azul="Azul"
}

const colorFavorito: Color=Color.Verde;
console.log(`Mi color favorito es: ${colorFavorito}`);

enum Estado{
    Activo=1,
    Inactivo,
    Pendiente
}

const estadoUsuario: Estado=Estado.Activo;
console.log(`El estado del usuario es: ${estadoUsuario}`);

console.log("Uniones en TypeScript: ");
type ID=number|string;

const idUsuario1: ID=123;
console.log(`ID del usuario 1: ${idUsuario1}`);

const idUsuario2: ID="abc123";
console.log(`ID del usuario 2: ${idUsuario2}`);

type ResultadoOperacion="Exitoso"|"Error";

const resultado1: ResultadoOperacion="Exitoso";
console.log(`Resultdo de literal types en TypeScript:`);
type Direccion="Norte"|"Sur"|"Este"|"Oeste";

const direccion1: Direccion ="Norte";
console.log(`Direccion 1: ${direccion1}`); 

const direccion2: Direccion ="Este";
console.log(`Direccion 2: ${direccion2}`);

type dado=1|2|3|4|5|6;
const dado: dado=4;
console.log(`Valor del dado: ${dado}`);