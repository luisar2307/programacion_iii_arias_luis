class RobotGuerrero{
    constructor(public nombre:string,
        protected energia:number
    ){

    }
    obtenerEnergia(): number{
        return this.energia;
    }
    recargar(cantidad: number= 2000): void{
        if(!Number(isFinite(cantidad) || cantidad <= 0)){
            throw new Error("Cantidad de energia invalida");
        }
        this.energia += cantidad;
    }
    consumir(cantidad: number): void{
        if(!Number(isFinite(cantidad) || cantidad <= 0)){
            throw new Error("Cantidad de energia invalida");
        }
        this.energia -= cantidad;
    }
    atacar(): number{
        this.consumir(5000);
        return 5000;
    }
}
class AfroditaA extends RobotGuerrero{
    constructor(energia: number){
        super("Afrodita A", energia);
    }
    lanzaMisiles(): number{
        this.consumir(1500);
        return 8500;
    }
    override atacar(){
        this.consumir(4000);
        return 7000;
    }
}
class MazingerZ extends RobotGuerrero{
    constructor(energia: number){
        super("Mazinger Z", energia);
    }
    fuegoDePecho(): number{
        const consumo= 3200;
        if(this.energia < consumo){
            throw new Error("Energia insuficiente");
        }
        this.consumir(consumo);
        return 8000;
    }
    rayoFotonico(): number{
        this.consumir(1000);
        return 4500;  
    }
    override atacar(){
        this.consumir(4000);
        return 7000;
    }
}

const mazinger=new MazingerZ(15000);
const afrodita=new AfroditaA(8000);
console.log(mazinger.atacar());
console.log(afrodita.atacar());