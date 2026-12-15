import { Injectable } from '@nestjs/common';
import { version } from 'os';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Luis Arias!';
  }

  getHealt():any{
    return{
      service: 'resistance-api',
      autor: 'Luis Arias',
      version: '0.0.1'

    };
  }

  createRegistroAlumno():any{
    return{
      nombre: 'Koyi',
      apellido: 'Kabuto',
      carrera: 'Piloto'

    };
  }

  getUsuario(id:string):any{
    return{
      id: id,
      nombre: 'Koyi con ID',
      apellido: 'Kabuto',
      carrera: 'Piloto'
    };
  }
  getOrdenes(estado:string, pagado: string):any{
    return{
      estado:estado,
      pagado:pagado
    };
  }

  crearPerfil(data:any):any{
    return{
      mensaje:" Registro Incluido",
      nombre: data.nombre,
      apellido:data.apellido,
      edad: data.edad,
    };
  }

  modificarPerfil(data:any, id:string):any{
    return{
      mensaje:" Registro Modificado",
      nombre: data.nombre,
      apellido:data.apellido,
      edad: data.edad,
    };
  }

  modificarEdadPerfil(data:any, id:string):any{
    return{
      mensaje:" Registro Modificado",
      id: id,
      nombre: 'Samuel',
      apellido:'Jackson',
      edad: data.edad,
    };
  }
  borrarPerfil(id:string):any{
    return{
      mensaje:" Registro eliminado satisfactoriamente",
      id: id,
      nombre: 'Samuel',
      apellido:'Jackson',
      edad: 70,
    };
  }
}
