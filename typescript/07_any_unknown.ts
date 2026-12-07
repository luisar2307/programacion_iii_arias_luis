let lecturaSensor: any="8500";
lecturaSensor = 8500;
lecturaSensor= true;
lecturaSensor=null;


let lecturaSensor2:any="8500";
lecturaSensor2=8500;
let recargaEnergia:number=1500;
const energiaTotal=lecturaSensor2+recargaEnergia;
console.log(`Energia total: ${energiaTotal}`); //Energia total: 10000
lecturaSensor2=8500;
const energiaTotal2=lecturaSensor2+recargaEnergia;
console.log(`Energia Total: ${energiaTotal2}`);

const lecturaSensor3:unknown="8500";
if( typeof lecturaSensor3 ==="string"){
    const energiaTotal3 = parseInt(lecturaSensor3)+recargaEnergia;
    console.log(`energia Total: ${energiaTotal3}`);
}else {
    console.log("La lectuar del sensor no es un string valido");
}

function emergenciaReactor(mensaje:string):never{
    throw new Error(mensaje);
}

const temperatura:number=1200;
const limiteCritico:number=1000;
if(temperatura>limiteCritico){
    emergenciaReactor("ALERTA la temperatura delñ reactor ha superadoo el limite critico")
}
console.log("Ek sistema de monitoreo del reactor funciona correctamente")