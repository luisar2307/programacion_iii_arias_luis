// src/doctores/dto/create-doctor.dto.ts
import { IsBoolean, IsEmail, IsOptional, IsString, IsUUID, Length, MaxLength } from 'class-validator';

export class CreateDoctorDto {
  @IsString()
  @Length(3, 100, { message: 'El nombre debe tener entre 3 y 100 caracteres' })
  nombre!: string;

  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  @MaxLength(150)
  correo!: string;

  @IsString()
  @Length(1, 20, { message: 'El consultorio debe tener entre 1 y 20 caracteres' })
  consultorio!: string;

  /**
   * El cliente envía el ID, no el objeto. El servicio lo resuelve a una
   * entidad real — y de paso comprueba que exista.
   */
  @IsUUID('4', { message: 'especialidadId debe ser un UUID válido' })
  especialidadId!: string;

  @IsOptional()
  @IsBoolean()
  disponible?: boolean;
}
