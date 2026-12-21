// src/especialidades/especialidades.service.ts
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { Especialidad } from './especialidad.entity';
import { CreateEspecialidadDto } from './dto/create-especialidad.dto';
import { UpdateEspecialidadDto } from './dto/update-especialidad.dto';

@Injectable()
export class EspecialidadesService {
  constructor(
    @InjectRepository(Especialidad)
    private readonly especialidadRepository: Repository<Especialidad>,
  ) {}

  // ── CREATE ───────────────────────────────────────────────────────────
  async create(dto: CreateEspecialidadDto): Promise<Especialidad> {
    const nombre = dto.nombre.trim();

    // Comprobamos ANTES para dar un mensaje útil, en lugar del error
    // ilegible que lanzaría el UNIQUE de PostgreSQL.
    const existente = await this.especialidadRepository.findOne({ where: { nombre } });
    if (existente) {
      throw new ConflictException(`Ya existe una especialidad llamada "${nombre}"`);
    }

    const especialidad = this.especialidadRepository.create({
      nombre,
      descripcion: dto.descripcion?.trim() ?? '',
      activa: dto.activa ?? true,
    });
    return this.especialidadRepository.save(especialidad);
  }

  // ── READ ─────────────────────────────────────────────────────────────
  async findAll(): Promise<Especialidad[]> {
    return this.especialidadRepository.find({ order: { nombre: 'ASC' } });
  }

  /** Aquí sí pedimos la relación: devuelve la especialidad con sus doctores. */
  async findOne(id: string): Promise<Especialidad> {
    const especialidad = await this.especialidadRepository.findOne({
      where: { id },
      relations: ['doctores'],
    });
    if (!especialidad) {
      throw new NotFoundException(`No existe una especialidad con el id ${id}`);
    }
    return especialidad;
  }

  // ── UPDATE ───────────────────────────────────────────────────────────
  async update(id: string, dto: UpdateEspecialidadDto): Promise<Especialidad> {
    const especialidad = await this.findOne(id);

    if (dto.nombre) {
      const nombre = dto.nombre.trim();
      // Not(id) = "otra especialidad distinta de esta". Evita el falso
      // conflicto al guardar sin cambiar el nombre.
      const ocupado = await this.especialidadRepository.findOne({
        where: { nombre, id: Not(id) },
      });
      if (ocupado) {
        throw new ConflictException(`Ya existe una especialidad llamada "${nombre}"`);
      }
      especialidad.nombre = nombre;
    }

    if (dto.descripcion !== undefined) especialidad.descripcion = dto.descripcion.trim();
    if (dto.activa !== undefined) especialidad.activa = dto.activa;

    return this.especialidadRepository.save(especialidad);
  }

  // ── DELETE ───────────────────────────────────────────────────────────
  async remove(id: string): Promise<void> {
    // findOne ya trae los doctores (relations: ['doctores']) y lanza el 404.
    const especialidad = await this.findOne(id);

    if (especialidad.doctores.length > 0) {
      throw new ConflictException(
        `No se puede eliminar: la especialidad tiene ${especialidad.doctores.length} doctor(es). ` +
          'Desactívala o reasigna sus doctores primero.',
      );
    }
    await this.especialidadRepository.remove(especialidad);
  }
}
