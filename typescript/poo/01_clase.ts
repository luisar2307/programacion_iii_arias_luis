
class robot {
    nombre: string;
    energia: number;

    constructor(nombre: string, energia: number) {
        this.nombre = nombre;
        this.energia = energia;
    }

    atacar(consumo: number, reserva: number): void {
        if (consumo + reserva > this.energia) {
            throw new Error('El consumo y la reserva no pueden ser mayores que la energia disponible.');
        }

        this.energia -= consumo + reserva;

        console.log(`${this.nombre} ha atacado. Energia restante: ${this.energia} KWh`);
    }
}

const mazinger = new robot('Mazinger Z', 7000);
const afrodita = new robot('Afrodita A', 5000);
const greatMazinger = new robot('Great Mazinger', 6000);

console.log('Nombre del robot: ', mazinger.nombre);
console.log('Energia del robot: ', mazinger.energia);

mazinger.atacar(3000, 1000);


class BestiaMecanica {
    nombre: string;
    energia: number;
    temperatura: number;
    piloto?: string | null;

    constructor(
        nombre: string,
        energia: number = 40,
        temperatura: number = 48,
        piloto?: string
    ) {
        this.nombre = nombre;
        this.energia = energia;
        this.temperatura = temperatura;
        this.piloto = piloto ?? null;
    }

    puedeAtacar(): boolean {
        if (this.energia > 80 && this.temperatura < 50) {
            return true;
        }

        return false;
    }

    obtenerPiloto(): string {
        return this.piloto ?? "Sin piloto asignado";
    }
}

const bestia1: BestiaMecanica = new BestiaMecanica("K-78", 100, 50, "Koyi");

console.log(bestia1.puedeAtacar());
console.log(bestia1.obtenerPiloto());

const bestia2: BestiaMecanica = new BestiaMecanica("K-79");

console.log(bestia2.puedeAtacar());
console.log(bestia2.obtenerPiloto());
