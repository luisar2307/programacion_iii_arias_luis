// src/doctores/doctor.entity.ts
import {
  Column, CreateDateColumn, Entity, JoinColumn, ManyToOne,
  PrimaryGeneratedColumn, UpdateDateColumn,
} from 'typeorm';
import { Especialidad } from '../especialidades/especialidad.entity';

@Entity('doctores')
export class Doctor {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 100 })
  nombre!: string;

  @Column({ unique: true, length: 150 })
  correo!: string;

  @Column({ length: 20 })
  consultorio!: string;

  @Column({ default: true })
  disponible!: boolean;

  /**
   * Un doctor SIEMPRE tiene especialidad (nullable: false).
   * onDelete RESTRICT: PostgreSQL impedirá borrar una especialidad con doctores.
   */
  @ManyToOne(() => Especialidad, (especialidad) => especialidad.doctores, {
    eager: true,
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'especialidad_id' })
  especialidad!: Especialidad;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}
