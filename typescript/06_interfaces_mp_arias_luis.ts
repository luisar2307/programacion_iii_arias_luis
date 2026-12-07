type perfil={
    nombre:string;
    edad:number;
    correo:string;
    activo:boolean;
};

const perfil1:perfil={
    nombre:"Juan Perez",
    edad:30,
    correo:"juan.perez@gmail.com",
    activo:true
};
console.log(`Perfil del paciente: ${perfil1.nombre}, Edad: ${perfil1.edad}, Correo: ${perfil1.correo}, Activo: ${perfil1.activo}`);

interface Consulta{
    id:number;
    paciente:string;
    edad:number;
    costo:number;
    disponible:boolean;
};

const consulta1:Consulta={
    id:1,
    paciente:"Maria Lopez",
    edad:30,
    costo:30,
    disponible:true
};
console.log(`Consulta 1: ${consulta1.paciente}, Costo: ${consulta1.costo}, Disponible: ${consulta1.disponible}`);

const consulta2:Consulta={
    id:2,
    paciente:"Pedro Ruiz",
    edad:25,
    costo:25,
    disponible:false
};
console.log(`Consulta 2: ${consulta2.paciente}, Costo: ${consulta2.costo}, Disponible: ${consulta2.disponible}`);

const consultas: Array<Consulta>=[consulta1,consulta2];
console.log("Lista de consultas: ");
consultas.forEach((consulta)=>{
    console.log(`ID: ${consulta.id}, Paciente: ${consulta.paciente}, Costo: ${consulta.costo}, Disponible: ${consulta.disponible}`);
});
