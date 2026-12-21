// src/doctores/doctores.service.ts
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor } from './doctor.entity';
import { Especialidad } from '../especialidades/especialidad.entity';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';

@Injectable()
export class DoctoresService {
  constructor(
    @InjectRepository(Doctor)
    private readonly doctorRepository: Repository<Doctor>,

    @InjectRepository(Especialidad)
    private readonly especialidadRepository: Repository<Especialidad>,
  ) {}

  private async buscarEspecialidad(especialidadId: string): Promise<Especialidad> {
    const especialidad = await this.especialidadRepository.findOne({
      where: { id: especialidadId },
    });
    if (!especialidad) {
      throw new NotFoundException(`No existe una especialidad con el id ${especialidadId}`);
    }
    return especialidad;
  }

  // ── CREATE ───────────────────────────────────────────────────────────
  async create(dto: CreateDoctorDto): Promise<Doctor> {
    const correo = dto.correo.trim().toLowerCase();

    const existente = await this.doctorRepository.findOne({ where: { correo } });
    if (existente) {
      throw new ConflictException('Ya existe un doctor con ese correo');
    }

    const especialidad = await this.buscarEspecialidad(dto.especialidadId);

    const doctor = this.doctorRepository.create({
      nombre: dto.nombre.trim(),
      correo,
      consultorio: dto.consultorio.trim(),
      disponible: dto.disponible ?? true,
      especialidad,
    });
    return this.doctorRepository.save(doctor);
  }

  // ── READ ─────────────────────────────────────────────────────────────
  async findAll(): Promise<Doctor[]> {
    // Sin `relations`: la especialidad viene sola porque es eager.
    return this.doctorRepository.find({ order: { nombre: 'ASC' } });
  }

  async findOne(id: string): Promise<Doctor> {
    const doctor = await this.doctorRepository.findOne({ where: { id } });
    if (!doctor) throw new NotFoundException(`No existe un doctor con el id ${id}`);
    return doctor;
  }

  // ── UPDATE ───────────────────────────────────────────────────────────
  async update(id: string, dto: UpdateDoctorDto): Promise<Doctor> {
    const doctor = await this.findOne(id);

    if (dto.especialidadId) {
      doctor.especialidad = await this.buscarEspecialidad(dto.especialidadId);
    }

    if (dto.correo) {
      const correo = dto.correo.trim().toLowerCase();
      const ocupado = await this.doctorRepository.findOne({ where: { correo } });
      // El `ocupado.id !== id` permite "cambiar" el correo por el mismo.
      if (ocupado && ocupado.id !== id) {
        throw new ConflictException('Ya existe un doctor con ese correo');
      }
      doctor.correo = correo;
    }

    if (dto.nombre !== undefined) doctor.nombre = dto.nombre.trim();
    if (dto.consultorio !== undefined) doctor.consultorio = dto.consultorio.trim();
    if (dto.disponible !== undefined) doctor.disponible = dto.disponible;

    return this.doctorRepository.save(doctor);
  }

  // ── DELETE ───────────────────────────────────────────────────────────
  async remove(id: string): Promise<void> {
    const doctor = await this.findOne(id);
    await this.doctorRepository.remove(doctor);
  }
}
