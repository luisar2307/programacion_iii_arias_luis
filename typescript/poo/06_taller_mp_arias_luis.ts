const consultas = [
    {
        cedula: "1701234567",
        paciente: "Juan Perez",
        tipo: "general",
        horas: 1,
        medicamentos: 20
    },
    {
        cedula: "1702345678",
        paciente: "Maria Lopez",
        tipo: "especializada",
        horas: 2,
        medicamentos: 50
    },
    {
        cedula: "1703456789",
        paciente: "Pedro Ruiz",
        tipo: "general",
        horas: 1,
        medicamentos: 15
    },
    {
        cedula: "1704567890",
        paciente: "Ana Torres",
        tipo: "urgencia",
        horas: 3,
        medicamentos: 80
    },
    {
        cedula: "1705678901",
        paciente: "Carlos Mora",
        tipo: "diagnostico",
        horas: 1,
        medicamentos: 0
    }
];

class ConsultaPaciente {
    public cedula: string;
    public paciente: string;
    public tipo: string;
    public horas: number;
    public medicamentos: number;

    constructor(
        cedula: string,
        paciente: string,
        tipo: string,
        horas: number,
        medicamentos: number
    ) {
        this.cedula = cedula;
        this.paciente = paciente;
        this.tipo = tipo;
        this.horas = horas;
        this.medicamentos = medicamentos;
    }

    calcularAtencion(): number {
        let tarifa: number = 0;

        switch (this.tipo) {
            case "general":
                tarifa = 20;
                break;
            case "especializada":
                tarifa = 35;
                break;
            case "urgencia":
                tarifa = 50;
                break;
            case "diagnostico":
                tarifa = 15;
                break;
            default:
                throw new Error("Tipo de consulta no valido");
        }

        return this.horas * tarifa;
    }

    calcularSubtotal(): number {
        return this.medicamentos + this.calcularAtencion();
    }

    calcularDescuento(): number {
        const subtotal = this.calcularSubtotal();

        if (subtotal >= 150) {
            return subtotal * 0.15;
        } else if (subtotal >= 80) {
            return subtotal * 0.10;
        } else {
            return 0;
        }
    }

    calcularIVA(): number {
        const baseImponible =
            this.calcularSubtotal() - this.calcularDescuento();

        return baseImponible * 0.15;
    }

    calcularTotal(): number {
        return (
            this.calcularSubtotal() -
            this.calcularDescuento() +
            this.calcularIVA()
        );
    }
}

const registros: ConsultaPaciente[] = consultas.map(
    consulta => new ConsultaPaciente(
        consulta.cedula,
        consulta.paciente,
        consulta.tipo,
        consulta.horas,
        consulta.medicamentos
    )
);

const facturas = registros.map(
    consulta => ({
        cedula: consulta.cedula,
        paciente: consulta.paciente,
        medicamentos: consulta.medicamentos,
        atencion: consulta.calcularAtencion(),
        subtotal: consulta.calcularSubtotal(),
        descuento: consulta.calcularDescuento(),
        iva: consulta.calcularIVA(),
        total: consulta.calcularTotal(),
        consulta: consulta
    })
);

console.table(facturas);

let contador: number = 1;
let totalFacturasFor: number = 0;
let objetoMayor: any;

for (let factura of facturas) {
    console.log("Paciente:", factura.paciente);
    console.log("Cedula:", factura.cedula);
    console.log("Medicamentos:", factura.medicamentos);
    console.log("Atencion:", factura.atencion);
    console.log("Subtotal:", factura.subtotal);
    console.log("Descuento:", factura.descuento);
    console.log("IVA:", factura.iva);
    console.log("Total:", factura.total);

    contador++;
    totalFacturasFor += factura.total;

    if (
        (objetoMayor && factura.total > objetoMayor.total) ||
        !objetoMayor
    ) {
        objetoMayor = factura;
    }
}

const totalFacturas = facturas.reduce(
    (acumulador, factura) => acumulador + factura.total,
    0
);

console.log("Total facturado:", totalFacturas.toFixed(2));
console.log("Total con For:", totalFacturasFor.toFixed(2));

const promedioFacturacion: number =
    totalFacturas / facturas.length;

console.log(`Promedio de facturacion: ${promedioFacturacion.toFixed(2)}`);

const mayorFactura = facturas.reduce((mayor, actual) => {
    if (actual.total > mayor.total) {
        return actual;
    } else {
        return mayor;
    }
});

console.log(
    "Factura de mayor monto:",
    mayorFactura.paciente,
    "Total:",
    mayorFactura.total
);

console.log(
    "Mayor factura con For:",
    objetoMayor.paciente,
    "Total:",
    objetoMayor.total
);

let contadorGeneral: number = 0;
let contadorEspecializada: number = 0;
let contadorUrgencia: number = 0;
let contadorDiagnostico: number = 0;

for (let consulta of consultas) {
    if (consulta.tipo == "general") {
        contadorGeneral++;
    } else if (consulta.tipo == "especializada") {
        contadorEspecializada++;
    } else if (consulta.tipo == "urgencia") {
        contadorUrgencia++;
    } else if (consulta.tipo == "diagnostico") {
        contadorDiagnostico++;
    }
}

console.log("Consultas generales:", contadorGeneral);
console.log("Consultas especializadas:", contadorEspecializada);
console.log("Consultas de urgencia:", contadorUrgencia);
console.log("Consultas de diagnostico:", contadorDiagnostico);

const consultasConDescuento: any[] = facturas.filter(
    factura => factura.descuento > 0
);

const reporteDescuentos: any[] = consultasConDescuento.map(
    factura => ({
        cedula: factura.cedula,
        paciente: factura.paciente,
        descuento: factura.descuento
    })
);

console.table(reporteDescuentos);