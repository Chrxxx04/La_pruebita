import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity() // Marca esta clase como una tabla en la base de datos
export class User {
  @PrimaryGeneratedColumn() // 'id' autogenerado como llave primaria
  id: number;

  @Column({ unique: true }) // Define una columna. 'unique: true' evita que existan dos usuarios con el mismo nombre
  username: string;

  @Column() // Columna para almacenar la contraseña (ya hasheada)
  password: string;
}