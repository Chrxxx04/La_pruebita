import { Test, TestingModule } from '@nestjs/testing'; // Importa las herramientas de prueba de NestJS
import { AppController } from './app.controller'; // Importa el controlador que vamos a probar
import { AppService } from './app.service'; // Importa el servicio que el controlador utiliza

// Define un bloque de pruebas para el AppController
describe('AppController', () => {
  let appController: AppController; // Variable para almacenar la instancia del controlador

  // Se ejecuta antes de cada prueba individual ('it')
  beforeEach(async () => {
    // Crea un módulo de pruebas que simula la configuración de la app real
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController], // Registra el controlador a probar
      providers: [AppService],      // Registra el servicio como proveedor (dependencia)
    }).compile(); // Compila el módulo para poder usarlo

    // Obtiene una instancia del controlador desde el módulo compilado
    appController = app.get<AppController>(AppController);
  });

  // Define un sub-bloque de pruebas para el método 'root'
  describe('root', () => {
    // Prueba individual que verifica el comportamiento esperado
    it('should return "Hello World!"', () => {
      // Verifica (expect) que el resultado de getHello() sea igual a "Hello World!"
      expect(appController.getHello()).toBe('Hello World!');
    });
  });
});