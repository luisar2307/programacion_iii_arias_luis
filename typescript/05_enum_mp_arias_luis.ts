console.log("Enumeraciones en TypeScript para consultas médicas: ");
enum Especialidad{
    MedicinaGeneral="Medicina General",
    Pediatria="Pediatria",
    Cardiologia="Cardiologia"
}

const especialidadElegida: Especialidad=Especialidad.MedicinaGeneral;
console.log(`La especialidad seleccionada es: ${especialidadElegida}`);

enum EstadoConsulta{
    Confirmada=1,
    Cancelada,
    Pendiente
}

const estadoConsulta: EstadoConsulta=EstadoConsulta.Confirmada;
console.log(`El estado de la consulta es: ${estadoConsulta}`);

console.log("Uniones en TypeScript: ");
type ID=number|string;

const idPaciente1: ID=123;
console.log(`ID del paciente 1: ${idPaciente1}`);

const idPaciente2: ID="PAC123";
console.log(`ID del paciente 2: ${idPaciente2}`);

type ResultadoConsulta="Atendido"|"Pendiente";

const resultado1: ResultadoConsulta="Atendido";
console.log(`Resultado de la consulta: ${resultado1}`);
type Direccion="Norte"|"Sur"|"Este"|"Oeste";

const direccion1: Direccion ="Norte";
console.log(`Direccion del consultorio 1: ${direccion1}`);

const direccion2: Direccion ="Este";
console.log(`Direccion del consultorio 2: ${direccion2}`);

type dado=1|2|3|4|5|6;
const dado: dado=4;
console.log(`Valor de referencia: ${dado}`);
