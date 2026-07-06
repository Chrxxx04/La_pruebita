import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // Importa el módulo para gestionar la base de datos con TypeORM
import { JwtModule } from '@nestjs/jwt'; // Importa el módulo para la gestión de tokens JWT
import { AppController } from './app.controller'; // Importa el controlador principal
import { AppService } from './app.service'; // Importa el servicio principal
import { User } from './user.entity'; // Importa la entidad de Usuario
import { Persona } from './persona.entity'; // Importa la entidad de Persona

// El decorador @Module define la estructura del módulo principal
@Module({
  imports: [
    // Configura la conexión a la base de datos SQLite
    TypeOrmModule.forRoot({
      type: 'better-sqlite3', // Especifica que el motor es SQLite
      database: 'database.sqlite', // Nombre del archivo de base de datos
      entities: [User, Persona], // Registra las entidades que usarán la BD
      synchronize: true, // Sincronización automática: crea tablas automáticamente al iniciar
    }),
    // Registra las entidades para que puedan ser inyectadas en los servicios
    TypeOrmModule.forFeature([User, Persona]),
    
    // Configura el módulo JWT para la autenticación
    JwtModule.register({
      secret: 'LLAVE_SECRETA_EXAMEN_JANAQ', // Clave secreta para firmar y validar tokens
      signOptions: { expiresIn: '1h' }, // Define que los tokens expiran en 1 hora
    }),
  ],
  controllers: [AppController], // Registra los controladores para manejar las rutas (URLs)
  providers: [AppService], // Registra los servicios que contienen la lógica de negocio
})
export class AppModule {} // Exporta la clase del módulo para que NestJS pueda inicializarla