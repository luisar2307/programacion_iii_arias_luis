const temperaturas:number[]=[420.-1,788,0,1200,1500,2000,-50,650];

let pacientesEstables:number =0;
let pacientesEnObservacion:number=0;
let registrosInvalidos:number=0;

for (const temperatura of temperaturas){
    if(temperatura<0){
        registrosInvalidos++
        console.log(`Registro invalido: ${temperatura}`);
    } else if (temperatura <= 1000){
        pacientesEnObservacion++
        console.log(`Registro en observacion: ${temperatura}`);
    }else {
        pacientesEstables++
        console.log(`Registro valido: ${temperatura}`);
    }
}

console.log(`Total de registros validos : ${pacientesEstables}`);
console.log(`Total de pacientes en observacion : ${pacientesEnObservacion}`);
console.log(`Total de registros invalidos : ${registrosInvalidos}`);
