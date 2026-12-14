
function calcularConsumo(potencia: number, tiempo: number): number {
    return potencia * tiempo;
}

const potenciaMotor: number = 150;
const tiempoVuelo: number = 2;
const consumoTotal: number = calcularConsumo(potenciaMotor, tiempoVuelo);

console.log(`Consumo total de energia: ${consumoTotal} Wh`);


function calcularPotenciaEfectiva(
    potenciaNominal: number, eficiencia: number, perdidas: number
): number {
    return potenciaNominal * eficiencia - perdidas;
}

const potenciaNominal: number = 200;
const eficiencia: number = 0.85;
const perdidas: number = 10;

const potenciaEfectiva: number = calcularPotenciaEfectiva(
    potenciaNominal, eficiencia, perdidas
);

console.log(`Potencia efectiva del motor: ${potenciaEfectiva} W`);


function puedeAtacar(
    energia: number, consumo: number, reserva: number,
    temperatura: number, incrementoTecnico: number
): boolean {
    const energiaDisponible: number = energia - consumo;

    return energiaDisponible >= reserva &&
        temperatura <= 100 + incrementoTecnico;
}

const autorizado: boolean = puedeAtacar(7000, 3000, 1000, 90, 5);

console.log(`¿Puede Atacar? ${autorizado ? "Si" : "No"}`);


function calcularBalance(
    produccion: number, consumo: number, horas: number
): {
    balancePorHora: number;
    balanceTotal: number;
    superavit: boolean;
    observacion: string;
} {
    const balancePorHoraCalculado: number = produccion - consumo;
    const balanceTotal: number = balancePorHoraCalculado * horas;
    const superavit: boolean = produccion > consumo;

    return {
        balancePorHora: balancePorHoraCalculado,
        balanceTotal,
        superavit,
        observacion: superavit
            ? "Superavit de energia"
            : "Deficit de energia"
    };
}

const balance = calcularBalance(1000, 800, 24);

console.log(balance);
console.log(`Balance por hora: ${balance.balancePorHora}`);
console.log(`Balance total en 24 horas: ${balance.balanceTotal}`);
console.log(`Superavit: ${balance.superavit ? "Si" : "No"}`);


interface EstadoVuelo {
    energia: number;
    consumo: number;
    reserva: number;
    temperatura: number;
    incrementoTecnico: number;
}

function evaluarEstadoVuelo(estado: EstadoVuelo): string {
    const energiaDisponible: number = estado.energia - estado.consumo;

    if (energiaDisponible < estado.reserva) {
        return "Alerta de energia";
    } else if (estado.temperatura > 100 + estado.incrementoTecnico) {
        return "Alerta de temperatura";
    } else {
        return "Vuelo seguro";
    }
}

const estadoVuelo: EstadoVuelo = {
    energia: 7000,
    consumo: 3000,
    reserva: 1000,
    temperatura: 90,
    incrementoTecnico: 5
};

const resultadoEvaluacion: string = evaluarEstadoVuelo(estadoVuelo);

console.log(`Resultado de la evaluación del estado de vuelo: ${resultadoEvaluacion}`);


let energiaMazinger:number=7000;
let energiaInstituto:number=5000;
const capacidadMaxima:number=10000;
const reservaInstituto:number=1000;

function recargarMazinger(cantidadSolicitada:number):void{
    if(!Number.isInteger(cantidadSolicitada) || cantidadSolicitada<=0){
        console.log ("Cantidad solicitada invalida. Debe ser un numero entero positivo")
        return;
    } else{
        const espacioDisponible:number=capacidadMaxima-energiaMazinger;
        if(cantidadSolicitada>espacioDisponible){
            console.log(`No se puede recargar. Solo hay espacio para ${espacioDisponible} kWh.` )
            return;
        }else if( energiaInstituto-cantidadSolicitada< reservaInstituto){
            console.log(`No se ouede recargar. El instituto necesita mantener una reserva de ${reservaInstituto} kWh.`)
        } else{
            energiaMazinger+=cantidadSolicitada;
            energiaInstituto-=cantidadSolicitada;
            console.log(`Recarga exitosa. Energia de Mazinger: ${energiaMazinger} kWh, Energia del Instituto ${energiaInstituto}`);
        }
        console.log(`Energia de Mazinger: ${energiaMazinger} kWh`);
    }
}

recargarMazinger(2000);
recargarMazinger(4000);

console.table({energiaMazinger , energiaInstituto});

function calcularPotencia(potenciaBase: number, eficiencia:number, aplificador ?: number): number{
    let potenciaFinal: number=potenciaBase*eficiencia;
    if(aplificador){
        potenciaFinal *= aplificador;
    }
    return potenciaFinal;
}

const potenciaBase:number=200;
const eficiencia1:number=0.85;
const potenciaConAmplificador: number=calcularPotencia(potenciaBase,eficiencia1,1.2);
console.log(`Potencia con amplificador: ${potenciaConAmplificador} kW`);
const potenciaSinAmplificador: number=calcularPotencia(potenciaBase,eficiencia1);
console.log(`Potencia sin amplificador: ${potenciaSinAmplificador} KW`);

function calcularDistanciaVuelo (energia:number, velocidad:number,consumoMinuto:number=200, reserva:number=2500):number{
    const energiaUtilizable:number=Math.max(0, energia-reserva);
    const minutoVuelo:number =energiaUtilizable/ consumoMinuto;
    const horasVuelo:number=minutoVuelo/60;
    return velocidad*horasVuelo; 
}

const energiaDisponible:number=7000;
const velocidadVuelo:number=300;
const distanciaMaxima:number=calcularDistanciaVuelo(energiaDisponible,velocidadVuelo);
console.log(`Distancia maxima de vuelo: ${distanciaMaxima.toFixed(2)} kw`);
const distanciaMaximaConParametros:number=calcularDistanciaVuelo(energiaDisponible,velocidadVuelo,250,2000);
console.log(`Distancia maxima de vuelo con parametros personalizados: ${distanciaMaximaConParametros}`);