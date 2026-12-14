type coordenadas = [number, number];

const punto: coordenadas = [10, 20];
console.log('Datos de la consulta (codigo y costo):', punto);

const otraCoordenada: coordenadas = [30, 40];
console.log('Otra consulta:', otraCoordenada);

//accediendo a los elementos de la tupla
console.log("Codigo:", punto[0]);
console.log("Costo:", punto[1]);

//modificando los elementos de la tupla
punto[0] = 15;
punto[1] = 25;
console.log('Datos de la consulta modificados:', punto);

//LONGITUD DE LA TUPLA
console.log("Longitud de la tupla:", punto.length);

//TUPLAS CON TIPOS DIFERENTES
type RGB = [number, number, number];
const color: RGB = [255, 0, 0];
console.log('Valores de referencia:', color);

//accediendo a los elementos de la tupla
console.log("Rojo:", color[0]);
console.log("Verde:", color[1]);
console.log("Azul:", color[2]);

const a: [string, number] = ["edad del paciente", 30];
console.log('Dato del paciente:', a);

//accediendo a los elementos de la tupla
console.log("Etiqueta:", a[0]);
console.log("Valor:", a[1]);

//modificando los elementos de la tupla
a[0] = "temperatura";
a[1] = 38;
console.log('Dato del paciente modificado:', a);

const numeroA: number=10;
const numeroB: number=20;
const divisionResultado:[number,string]= numeroB===0 ? [0, "Error:Division por cero"] :
    [numeroA/numeroB, "Exitoso"];
const [resultado,estado]= divisionResultado;
if (estado === "Exitoso"){
    console.log("Resultado del calculo: ", resultado);
}
console.log("Resultado del calculo: ", divisionResultado[0]);
