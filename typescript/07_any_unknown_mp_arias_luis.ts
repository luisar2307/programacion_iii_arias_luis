let lecturaPaciente: any="8500";
lecturaPaciente = 8500;
lecturaPaciente= true;
lecturaPaciente=null;


let lecturaPaciente2:any="8500";
lecturaPaciente2=8500;
let costoConsulta:number=1500;
const totalConsulta=lecturaPaciente2+costoConsulta;
console.log(`Costo total: ${totalConsulta}`); //Costo total: 10000
lecturaPaciente2=8500;
const totalConsulta2=lecturaPaciente2+costoConsulta;
console.log(`Costo total: ${totalConsulta2}`);

const lecturaPaciente3:unknown="8500";
if( typeof lecturaPaciente3 ==="string"){
    const totalConsulta3 = parseInt(lecturaPaciente3)+costoConsulta;
    console.log(`Costo total: ${totalConsulta3}`);
}else {
    console.log("El dato del paciente no es un string valido");
}

function emergenciaMedica(mensaje:string):never{
    throw new Error(mensaje);
}

const temperatura:number=40;
const limiteCritico:number=39;
if(temperatura>limiteCritico){
    emergenciaMedica("ALERTA la temperatura del paciente ha superado el limite establecido")
}
console.log("El sistema de registro medico funciona correctamente");
