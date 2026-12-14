abstract class ServicioMedico {
    constructor(
        public nombre: string,
        protected duracion: number,
        protected tarifa: number
    ) {}

    abstract calcularCosto(): number;
    abstract calcularDuracion(): number;

    mostrarInformacion(): void {
        console.log(`Servicio: ${this.nombre}`);
        console.log(`Duracion: ${this.duracion} minutos`);
        console.log(`Tarifa: $${this.tarifa}`);
    }
}

class ConsultaPresencial extends ServicioMedico {
    override calcularCosto(): number {
        return this.tarifa + 10;
    }

    override calcularDuracion(): number {
        return this.duracion;
    }
}

class Teleconsulta extends ServicioMedico {
    override calcularCosto(): number {
        return this.tarifa;
    }

    override calcularDuracion(): number {
        return this.duracion - 5;
    }
}

const consultaPresencial = new ConsultaPresencial(
    "Consulta presencial",
    45,
    40
);

const teleconsulta = new Teleconsulta(
    "Consulta virtual",
    30,
    35
);

consultaPresencial.mostrarInformacion();
console.log("Costo final:", consultaPresencial.calcularCosto());
console.log("Duracion final:", consultaPresencial.calcularDuracion());

teleconsulta.mostrarInformacion();
console.log("Costo final:", teleconsulta.calcularCosto());
console.log("Duracion final:", teleconsulta.calcularDuracion());

const teleconsultaUte = new Teleconsulta(
    "Teleconsulta UTE",
    40,
    30
);

teleconsultaUte.mostrarInformacion();
console.log("Costo final:", teleconsultaUte.calcularCosto());
console.log("Duracion final:", teleconsultaUte.calcularDuracion());