// src/doctores/doctores.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DoctoresService } from './doctores.service';
import { DoctoresController } from './doctores.controller';
import { Doctor } from './doctor.entity';
import { Especialidad } from '../especialidades/especialidad.entity';

@Module({
  // Dos repositorios: el propio y el del padre, que el servicio necesita resolver.
  imports: [TypeOrmModule.forFeature([Doctor, Especialidad])],
  controllers: [DoctoresController],
  providers: [DoctoresService],
  exports: [DoctoresService],
})
export class DoctoresModule {}
