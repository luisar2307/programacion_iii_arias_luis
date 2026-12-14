class ConsultaMedica {
    constructor(
        public tipo: string,
        protected costo: number
    ) {}

    obtenerCosto(): number {
        return this.costo;
    }

    aplicarDescuento(cantidad: number = 0): void {
        if (!Number.isFinite(cantidad) || cantidad < 0 || cantidad > this.costo) {
            throw new Error("Descuento invalido");
        }

        this.costo -= cantidad;
    }

    calcularPago(): number {
        return this.costo;
    }
}

class ConsultaGeneral extends ConsultaMedica {
    constructor(costo: number) {
        super("Consulta General", costo);
    }

    override calcularPago(): number {
        this.aplicarDescuento(5);
        return this.costo;
    }
}

class ConsultaEspecializada extends ConsultaMedica {
    constructor(costo: number) {
        super("Consulta Especializada", costo);
    }

    override calcularPago(): number {
        this.aplicarDescuento(10);
        return this.costo;
    }
}

class ConsultaUrgente extends ConsultaMedica {
    constructor(costo: number) {
        super("Consulta de Urgencia", costo);
    }

    override calcularPago(): number {
        this.aplicarDescuento(0);
        return this.costo;
    }
}

const consultaGeneral = new ConsultaGeneral(50);
const consultaEspecializada = new ConsultaEspecializada(100);
const consultaUrgente = new ConsultaUrgente(150);

console.log("Pago consulta general:", consultaGeneral.calcularPago());
console.log("Pago consulta especializada:", consultaEspecializada.calcularPago());
console.log("Pago consulta urgente:", consultaUrgente.calcularPago());