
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
