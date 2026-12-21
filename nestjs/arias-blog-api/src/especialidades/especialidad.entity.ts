// src/especialidades/especialidad.entity.ts
import {
  Column, CreateDateColumn, Entity, OneToMany,
  PrimaryGeneratedColumn, UpdateDateColumn,
} from 'typeorm';
import { Doctor } from '../doctores/doctor.entity';

@Entity('especialidades')
export class Especialidad {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true, length: 80 })
  nombre!: string;

  @Column({ type: 'text', default: '' })
  descripcion!: string;

  @Column({ default: true })
  activa!: boolean;

  /**
   * El lado "uno" de la relación. NO crea ninguna columna en esta tabla:
   * la clave foránea vive en `doctores.especialidad_id`. Esto solo permite
   * pedir las especialidades con sus doctores usando relations: ['doctores'].
   */
  @OneToMany(() => Doctor, (doctor) => doctor.especialidad)
  doctores!: Doctor[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}
