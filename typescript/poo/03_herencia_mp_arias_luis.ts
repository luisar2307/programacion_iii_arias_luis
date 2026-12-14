class PersonalMedico {
    constructor(
        public nombre: string,
        protected consultasAtendidas: number
    ) {}

    obtenerConsultas(): number {
        return this.consultasAtendidas;
    }

    registrarAtencion(cantidad: number = 1): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Cantidad de atenciones invalida");
        }

        this.consultasAtendidas += cantidad;
    }

    cancelarAtencion(cantidad: number): void {
        if (
            !Number.isFinite(cantidad) ||
            cantidad <= 0 ||
            cantidad > this.consultasAtendidas
        ) {
            throw new Error("Cantidad de atenciones invalida");
        }

        this.consultasAtendidas -= cantidad;
    }
}

class MedicoGeneral extends PersonalMedico {
    constructor(consultasAtendidas: number) {
        super("Medico General", consultasAtendidas);
    }

    atenderConsulta(): number {
        this.registrarAtencion();
        return 30;
    }

    realizarChequeo(): number {
        this.registrarAtencion();
        return 20;
    }
}

class MedicoEspecialista extends PersonalMedico {
    constructor(consultasAtendidas: number) {
        super("Medico Especialista", consultasAtendidas);
    }

    atenderEspecialidad(): number {
        this.registrarAtencion();
        return 50;
    }
}

const medicoGeneral = new MedicoGeneral(15);
const medicoEspecialista = new MedicoEspecialista(8);

console.log("Consulta general:", medicoGeneral.atenderConsulta());
console.log("Consulta especializada:", medicoEspecialista.atenderEspecialidad());

console.log("Atenciones del medico general:", medicoGeneral.obtenerConsultas());
console.log("Atenciones del especialista:", medicoEspecialista.obtenerConsultas());