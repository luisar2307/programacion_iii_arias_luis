class paciente {
    nombre:string;
    edad:number;
    constructor(nombre:string,edad:number){
        this.nombre=nombre;
        this.edad=edad;
    }

    registrarConsulta(costo:number,descuento:number):void{
        if(costo> this.edad){
            throw new Error('El costo no puede ser mayor que la edad registrada. ');
        }
        this.edad-= costo+descuento;
        console.log(`${this.nombre} ha registrado una consulta. Edad restante: ${this.edad} años`);
    }
}

const juan= new paciente ('Juan Perez' , 70);
const maria =new paciente('Maria Lopez', 65);
const pedro =new paciente('Pedro Ruiz', 60);

console.log('Nombre del paciente: ', juan.nombre);
console.log('Edad del paciente: ', juan.edad);

juan.registrarConsulta(30,10);
