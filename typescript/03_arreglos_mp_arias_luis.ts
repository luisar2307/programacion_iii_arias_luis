const numeros:number[]=[1,2,3,4,5];
console.log(`Arreglo de numeros de consulta: ${numeros}`);

const nombres:Array<string>=["Juan","Maria","Pedro"];
console.log(`Arreglo de nombres de pacientes: ${nombres}`);

const booleanos:boolean[]=[true,false,true];
console.log(`Arreglo de confirmaciones: ${booleanos}`);

// Accediendo a elementos del arreglo
console.log(`Primer numero de consulta: ${numeros[0]}`);
console.log(`Segundo paciente: ${nombres[1]}`);
console.log(`Tercera confirmacion: ${booleanos[2]}`);

// Modificando elementos del arreglo
numeros[0]=10;
console.log(`Arreglo de consultas modificado: ${numeros}`);

nombres[1]="Ana";
console.log(`Arreglo de pacientes modificado: ${nombres}`);

booleanos[2]=false;
console.log(`Arreglo de confirmaciones modificado: ${booleanos}`);

//Incluyendo elementos en el arreglo
numeros.push(6);
console.log(`Arreglo de consultas con elemento agregado: ${numeros}`);

nombres.push("Luis");
console.log(`Arreglo de pacientes con elemento agregado: ${nombres}`);

//eliminando elementos del arreglo
numeros.pop();
console.log(`Arreglo de consultas con elemento eliminado: ${numeros}`);

// Longitud del arreglo

console.log("Longitud del arreglo de consultas: "+ numeros.length);
console.log("Longitud del arreglo de pacientes: "+ nombres.length);
console.log("Longitud del arreglo de confirmaciones: "+ booleanos.length);

type Consulta={
    paciente:string;
    costo:number;
    confirmada:boolean;
}

const consulta1:Consulta={paciente:"Juan Perez", costo:30, confirmada:true};
console.log("Consulta 1: ", consulta1);

const consulta2:Consulta={paciente:"Maria Lopez", costo:25, confirmada:false};
console.log("Consulta 2: ", consulta2);

const consulta3:Consulta={paciente:"Pedro Ruiz", costo:40, confirmada:true};
console.log("Consulta 3: ", consulta3);

const agenda:Consulta[]=[
    consulta1,
    consulta2,
    consulta3
];

console.log("Agenda de consultas: ", agenda);

// Accediendo a propiedades de los objetos en el arreglo
console.log(`Paciente de la primera consulta: ${agenda[0].paciente}`);
console.log(`Costo de la segunda consulta: ${agenda[1].costo}`);
console.log(`Confirmacion de la tercera consulta: ${agenda[2].confirmada}`);
// Filtrando consultas confirmadas
const consultasConfirmadas= agenda.filter(consulta=>consulta.confirmada);
console.log("Consultas confirmadas: ", consultasConfirmadas);

// Mapeando nombres de pacientes
const nombresPacientes= agenda.map(consulta=>consulta.paciente);
console.log("Nombres de pacientes: ", nombresPacientes);
