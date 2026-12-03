class robot {
    nombre:string;
    energia:number;
    constructor(nombre:string,energia:number){
        this.nombre=nombre;
        this.energia=energia;
    }

    atacar(consumo:number,reserva:number):void{
        if(consumo> this.energia){
            throw new Error('El consumo no puede ser mayor que la energia disponible. ');
        }
        this.energia-= consumo+reserva;
        console.log(`${this.nombre} ha atacadp. Energia restantte: ${this.energia} KWh`);
    }
}

const mazinger= new robot ('Mazinger Z' , 7000);
const afrodita =new robot('Afrodita A', 5000);
const greatMazinger= new robot('Great Mazinger', 6000);

console.log('Nombre del robot: ', mazinger.nombre);
console.log('Energia del robot: ', mazinger.energia);

mazinger.atacar(3000,1000);