const costoRecibido="8500";
const costoAdicional:number=1500;

//conversiones de string a number usando parseInt
const costoTotal=parseInt(costoRecibido)+costoAdicional;
console.log(`Costo total: ${costoTotal}`); //Costo total: 10000

//conversiones de string a numero usando number
const costoTotal1=Number(costoRecibido)+costoAdicional;
console.log(`Costo total (USANDO Number()): ${costoTotal1}`); //Costo total: 10000

//Otra forma de conversion usando el operador unario +
const costoTotal2= +costoRecibido+costoAdicional;
console.log(`Costo total (USANDO OPERADOR +): ${costoTotal2}`); //Costo total: 10000

//conversion de numero a strings
const costoTotalString=costoTotal.toString();
console.log(`Costo total (USANDO toString()): ${costoTotalString}`); //Costo total: 10000

const costoTotalString2="255.7";
const costoTotalFloat =parseFloat(costoTotalString2) + costoAdicional;
console.log(`Costo total (USANDO parseFloat()): ${costoTotalFloat}`); //Costo total: 1755.7
