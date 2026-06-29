import {
  IsBoolean,
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsNumber,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateJugadorDto {
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @MaxLength(100)
  nombre: string;

  @IsInt({ message: 'El dorsal debe ser un numero entero' })
  @Min(1)
  @Max(99)
  dorsal: number;

  @IsNotEmpty({ message: 'La posicion es obligatoria' })
  @MaxLength(30)
  posicion: string;

  @IsDateString({}, { message: 'La fecha de nacimiento no es valida' })
  fechaNacimiento: string;

  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'La altura debe ser decimal' })
  @Min(1.4)
  @Max(2.2)
  alturaM: number;

  @IsBoolean()
  esCapitan: boolean;

  @IsInt({ message: 'Debe seleccionar una seleccion valida' })
  @Min(1)
  seleccionId: number;
}
