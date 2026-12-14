const energiaRecibida="8500";
const recargaEnergia:number=1500;

//conversiones de string a number usando parseInt
const energiaTotal=parseInt(energiaRecibida)+recargaEnergia;
console.log(`Energia total: ${energiaTotal}`); //Energia total: 10000

//conversiones de string a numero usando number
const energiaTotal1=Number(energiaRecibida)+recargaEnergia;
console.log(`Energia total (USANDO Number()): ${energiaTotal1}`); //Energia total: 10000

//Otra forma de conversion usando el operador unario +
const energiaTotal2= +energiaRecibida+recargaEnergia;
console.log(`Energia total (USANDO OPERADOR +): ${energiaTotal2}`); //Energia total: 10000

//conversion de numero a strings
const energiaTotalString=energiaTotal.toString();
console.log(`Energia total (USANDO toString()): ${energiaTotalString}`); //Energia total: 10000

const energiaTotalString2="255.7";
const energiaTotalFloat =parseFloat(energiaTotalString2) + recargaEnergia;
console.log(`Energia total (USANDO parseFloat()): ${energiaTotalFloat}`); //Energia total: 1755.7