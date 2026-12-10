const potenciaOfensiva:number=80;
const resistenciaBlindaje:number=60;
const proximidad:number=70;

const nivelAmenaza:number=potenciaOfensiva+resistenciaBlindaje+proximidad;

let clasificacion:"baja"|"media"|"alta"|"critica";

if(nivelAmenaza<100){
    clasificacion="baja";
}else if(nivelAmenaza>=100 && nivelAmenaza<200){
    clasificacion="media";
}else if(nivelAmenaza>=200 && nivelAmenaza<300){
    clasificacion="alta";
}else{
    clasificacion="critica";
}

console.log(`Nivel de amenaza: ${nivelAmenaza}, Clasificación: ${clasificacion}`);

const energia:number=7000;
const consumoVuelo:number=3000;
const reservaEnergia:number=1000;

const estadoVuelo:string=energia-consumoVuelo >= reservaEnergia
    ?"Vuelo seguro"
    :"Alerta de energia";
console.log(`Estado de vuelo ${estadoVuelo}`);

const produccionSensor:number|null=null;
const produccionEmergencia:Number=1500;

const produccionEstimada:Number=produccionSensor ?? produccionEmergencia;
console.log(`Produccion estimada ${produccionEstimada}`)