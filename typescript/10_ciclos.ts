const lecturasRadar:number[]=[420.-1,788,0,1200,1500,2000,-50,650];

let objetivosValidos:number =0;
let objetivosEnAlcance:number=0;
let lecturasInvalidas:number=0;

for (const distancia of lecturasRadar){
    if(distancia<0){
        lecturasInvalidas++
        console.log(`Lectura Invalida: ${distancia}`);
    } else if (distancia <= 1000){
        objetivosEnAlcance++
        console.log(`Objetivo en Alcance: ${distancia}`);
    }else {
        objetivosValidos++
        console.log(`Objetivo Valido: ${distancia}`);
    }
}

console.log(`Total de objetivos validos : ${objetivosValidos}`);
console.log(`Total de objetivos en alcance : ${objetivosEnAlcance}`);
console.log(`Total de lecturas invalidas : ${lecturasInvalidas}`);