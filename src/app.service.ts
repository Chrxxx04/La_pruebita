import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { Persona } from './persona.entity';
import * as bcrypt from 'bcrypt'; // Librería para cifrado de contraseñas

@Injectable()
export class AppService implements OnModuleInit {
  constructor(
    // Inyecta los repositorios para interactuar con las tablas User y Persona
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectRepository(Persona) private personaRepo: Repository<Persona>,
  ) {}

  // Se ejecuta automáticamente al iniciar la aplicación
  async onModuleInit() {
    // 1. Crea un usuario administrador por defecto si no existe
    const adminExiste = await this.userRepo.findOne({ where: { username: 'admin' } });
    if (!adminExiste) {
      const hashedPassword = await bcrypt.hash('admin123', 10); // Encripta la contraseña
      await this.userRepo.save({ username: 'admin', password: hashedPassword });
    }

    // 2. Inserta datos de prueba en la tabla Persona si está vacía
    const personas = await this.personaRepo.find();
    if (personas.length === 0) {
      await this.personaRepo.save([
        { nombre: 'Jane', apellido: 'Smith', email: 'js@gmail.com', telefono: '123456789', direccion: 'Puerto malabrigo', hobby: 'fotografia' },
        { nombre: 'Tristan', apellido: 'Rodriguez', email: 'tr@gmail.com', telefono: '987654321', direccion: 'paris', hobby: '' },
        { nombre: 'Andrea', apellido: 'Jones', email: 'aj@gmail.com', telefono: '123789456', direccion: 'londres', hobby: 'danzar' }
      ]);
    }
  }

  // --- MÉTODOS DEL CRUD ---

  // Obtiene todos los registros de personas
  obtenerTodas() {
    return this.personaRepo.find();
  }

  // Busca una persona específica por su ID
  obtenerPorId(id: number) {
    return this.personaRepo.findOne({ where: { id } });
  }

  // Crea un nuevo registro
  crear(data: any) {
    return this.personaRepo.save(data);
  }

  // Actualiza un registro existente
  async actualizar(id: number, data: any) {
    await this.personaRepo.update(id, data);
  }

  // Elimina un registro por ID
  eliminar(id: number) {
    return this.personaRepo.delete(id);
  }

  // --- LÓGICA DE AUTENTICACIÓN ---

  // Valida el login buscando al usuario y comparando la contraseña cifrada
  async validarUsuario(username: string, pass: string): Promise<User | null> {
    const user = await this.userRepo.findOne({ where: { username } });
    // Verifica si el usuario existe y si la contraseña enviada coincide con la guardada
    if (user && await bcrypt.compare(pass, user.password)) {
      return user; // Si es válido, retorna el usuario
    }
    return null; // Si falla, retorna null
  }
}