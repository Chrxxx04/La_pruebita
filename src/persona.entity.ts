import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm'; // Importa decoradores de TypeORM

@Entity() // Marca esta clase como una tabla en la base de datos
export class Persona {
  @PrimaryGeneratedColumn() // Define que 'id' es la llave primaria y se autogenera
  id: number;

  @Column() // Define una columna en la tabla
  nombre: string;

  @Column()
  apellido: string;

  @Column()
  email: string;

  @Column()
  telefono: string;

  @Column()
  direccion: string;

  @Column()
  hobby: string;
}