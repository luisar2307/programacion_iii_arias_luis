const numeros:number[]=[1,2,3,4,5];
console.log(`Arreglo de numeros: ${numeros}`);

const nombres:Array<string>=["Juan","Maria","Pedro"];
console.log(`Arreglo de nombres: ${nombres}`);

const booleanos:boolean[]=[true,false,true];
console.log(`Arreglo de booleanos: ${booleanos}`);

// Accediendo a elementos del arreglo
console.log(`Primer numero: ${numeros[0]}`);
console.log(`Segundo nombre: ${nombres[1]}`);
console.log(`Tercer booleano: ${booleanos[2]}`);

// Modificando elementos del arreglo
numeros[0]=10;
console.log(`Arreglo de numeros modificado: ${numeros}`);

nombres[1]="Ana";
console.log(`Arreglo de nombres modificado: ${nombres}`);

booleanos[2]=false;
console.log(`Arreglo de booleanos modificado: ${booleanos}`);

//Incluyendo elementos en el arreglo
numeros.push(6);
console.log(`Arreglo de numeros con elemento agregado: ${numeros}`);

nombres.push("Luis");
console.log(`Arreglo de nombres con elemento agregado: ${nombres}`);

//eliminando elementos del arreglo
numeros.pop();
console.log(`Arreglo de numeros con elemento eliminado: ${numeros}`);

// Longitud del arreglo

console.log("Longitud del arreglo de numeros: "+ numeros.length);
console.log("Longitud del arreglo de nombres: "+ nombres.length);
console.log("Longitud del arreglo de booleanos: "+ booleanos.length);

type Producto={
    nombre:string;
    precio:number;
    disponible:boolean;
}

const producto1:Producto={nombre:"Producto 1", precio:100, disponible:true};
console.log("Producto 1: ", producto1);

const producto2:Producto={nombre:"Producto 2", precio:200, disponible:false};
console.log("Producto 2: ", producto2);

const producto3:Producto={nombre:"Producto 3", precio:300, disponible:true};
console.log("Producto 3: ", producto3);

const catalogo:Producto[]=[
    producto1,
    producto2,
    producto3
];

console.log("Catalogo de productos: ", catalogo);

// Accediendo a propiedades de los  objetos en el arreglo
console.log(`Nombre del primer producto: ${catalogo[0].nombre}`);
console.log(`Precio del segundo producto: ${catalogo[1].precio}`);
console.log(`Disponibilidad del tercer producto: ${catalogo[2].disponible}`);
// Filtrando productos disponibles
const productosDisponibles= catalogo.filter(producto=>producto.disponible);
console.log("Productos disponibles: ", productosDisponibles);

// Mapeando nombres de productos
const nombresProductos= catalogo.map(producto=>producto.nombre);
console.log("Nombres de productos: ", nombresProductos);

