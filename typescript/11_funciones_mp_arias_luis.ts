
function calcularCosto(costo: number, cantidad: number): number {
    return costo * cantidad;
}

const costoConsulta: number = 150;
const cantidadConsultas: number = 2;
const costoTotal: number = calcularCosto(costoConsulta, cantidadConsultas);

console.log(`Costo total de las consultas: ${costoTotal} USD`);


function calcularCostoFinal(
    costoBase: number, descuento: number, recargo: number
): number {
    return costoBase * descuento - recargo;
}

const costoBase: number = 200;
const descuento: number = 0.85;
const recargo: number = 10;

const costoFinal: number = calcularCostoFinal(
    costoBase, descuento, recargo
);

console.log(`Costo final de la consulta: ${costoFinal} USD`);


function puedeAgendar(
    presupuesto: number, costo: number, reserva: number,
    temperatura: number, incremento: number
): boolean {
    const presupuestoDisponible: number = presupuesto - costo;

    return presupuestoDisponible >= reserva &&
        temperatura <= 100 + incremento;
}

const autorizado: boolean = puedeAgendar(7000, 3000, 1000, 90, 5);

console.log(`¿Puede agendar la consulta? ${autorizado ? "Si" : "No"}`);


function calcularBalance(
    ingresos: number, gastos: number, meses: number
): {
    balancePorMes: number;
    balanceTotal: number;
    superavit: boolean;
    observacion: string;
} {
    const balancePorMesCalculado: number = ingresos - gastos;
    const balanceTotal: number = balancePorMesCalculado * meses;
    const superavit: boolean = ingresos > gastos;

    return {
        balancePorMes: balancePorMesCalculado,
        balanceTotal,
        superavit,
        observacion: superavit
            ? "Superavit de ingresos"
            : "Deficit de ingresos"
    };
}

const balance = calcularBalance(1000, 800, 24);

console.log(balance);
console.log(`Balance por mes: ${balance.balancePorMes}`);
console.log(`Balance total en 24 meses: ${balance.balanceTotal}`);
console.log(`Superavit: ${balance.superavit ? "Si" : "No"}`);


interface EstadoConsulta {
    presupuesto: number;
    costo: number;
    reserva: number;
    temperatura: number;
    incremento: number;
}

function evaluarEstadoConsulta(estado: EstadoConsulta): string {
    const presupuestoDisponible: number = estado.presupuesto - estado.costo;

    if (presupuestoDisponible < estado.reserva) {
        return "Alerta de presupuesto";
    } else if (estado.temperatura > 100 + estado.incremento) {
        return "Alerta de temperatura";
    } else {
        return "Consulta autorizada";
    }
}

const estadoConsulta: EstadoConsulta = {
    presupuesto: 7000,
    costo: 3000,
    reserva: 1000,
    temperatura: 90,
    incremento: 5
};

const resultadoEvaluacion: string = evaluarEstadoConsulta(estadoConsulta);

console.log(`Resultado de la evaluación de la consulta: ${resultadoEvaluacion}`);

