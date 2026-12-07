const nivelDolor:number=80;
const temperaturaPaciente:number=60;
const frecuenciaCardiaca:number=70;

const nivelRiesgo:number=nivelDolor+temperaturaPaciente+frecuenciaCardiaca;

let clasificacion:"baja"|"media"|"alta"|"critica";

if(nivelRiesgo<100){
    clasificacion="baja";
}else if(nivelRiesgo>=100 && nivelRiesgo<200){
    clasificacion="media";
}else if(nivelRiesgo>=200 && nivelRiesgo<300){
    clasificacion="alta";
}else{
    clasificacion="critica";
}

console.log(`Nivel de riesgo: ${nivelRiesgo}, Clasificación: ${clasificacion}`);

const energia:nuber=7000;
const costoTratamiento:number=3000;
const reserva:number=1000;

const estadoConsulta:string=energia-costoTratamiento >= reserva
    ?"Consulta autorizada"
    :"Alerta de presupuesto";
console.log(`Estado de la consulta ${estadoConsulta}`);

const costoSeguro:number|null=null;
const costoEmergencia:Number=1500;

const costoEstimado:number=costoSeguro ?? costoEmergencia;
console.log(`Costo estimado ${costoEstimado}`);
