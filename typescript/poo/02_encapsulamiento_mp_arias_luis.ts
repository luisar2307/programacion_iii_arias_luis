class GestionConsultas {
    private consultasRealizadas: number;
    private capacidadMaxima: number;

    constructor(
        consultasRealizadas: number,
        capacidadMaxima: number
    ) {
        if (
            !Number.isFinite(capacidadMaxima) ||
            capacidadMaxima <= 0 ||
            !Number.isFinite(consultasRealizadas) ||
            consultasRealizadas < 0 ||
            consultasRealizadas > capacidadMaxima
        ) {
            throw new Error("Configuracion de consultas invalida");
        }

        this.capacidadMaxima = capacidadMaxima;
        this.consultasRealizadas = consultasRealizadas;
    }

    obtenerConsultas(): number {
        return this.consultasRealizadas;
    }

    registrarConsulta(cantidad: number): void {
        if (
            !Number.isFinite(cantidad) ||
            cantidad <= 0
        ) {
            throw new Error("Cantidad de consultas invalida");
        }

        if (
            this.consultasRealizadas + cantidad >
            this.capacidadMaxima
        ) {
            throw new Error("Capacidad maxima de consultas superada");
        }

        this.consultasRealizadas += cantidad;
    }

    cancelarConsulta(cantidad: number): void {
        if (
            !Number.isFinite(cantidad) ||
            cantidad <= 0
        ) {
            throw new Error("Cantidad invalida");
        }

        if (cantidad > this.consultasRealizadas) {
            throw new Error("No existen suficientes consultas registradas");
        }

        this.consultasRealizadas -= cantidad;
    }
}

const gestion = new GestionConsultas(10, 15);

try {
    gestion.registrarConsulta(3);
    gestion.registrarConsulta(1);

    console.log("Consultas registradas:", gestion.obtenerConsultas());
} catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
    }
}