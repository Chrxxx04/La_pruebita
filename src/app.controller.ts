import { Controller, Get, Post, Body, Req, Res, Param, Render } from '@nestjs/common';
import { AppService } from './app.service';
import { JwtService } from '@nestjs/jwt';
import { Response, Request } from 'express';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly jwtService: JwtService,
  ) {}

  // MÉTODO PRIVADO: Verifica si el usuario tiene un token válido en sus cookies
  private verificarAutenticacion(req: Request): boolean {
    try {
      const cookieHeader = req.headers.cookie || '';
      // Busca en los headers el patrón 'token=' para extraer el valor del JWT
      const match = cookieHeader.match(/token=([^;]+)/);
      if (!match) return false; // Si no hay token, la autenticación falla

      const token = match[1];
      this.jwtService.verify(token); // Valida la firma y expiración del token
      return true; // Si es válido, retorna true
    } catch (e) {
      return false; // Si ocurre un error (token inválido o expirado), retorna false
    }
  }

  // RUTA RAIZ: Muestra la lista (CRUD) principal, protegida por autenticación
  @Get()
  async root(@Req() req: Request, @Res() res: Response) {
    if (!this.verificarAutenticacion(req)) {
      return res.redirect('/login'); // Si no está autenticado, redirige al login
    }
    const personas = await this.appService.obtenerTodas();
    return res.render('index', { personas }); // Renderiza la vista principal con los datos
  }

  // RUTA LOGIN: Muestra el formulario de acceso
  @Get('login')
  getLogin(@Req() req: Request, @Res() res: Response) {
    if (this.verificarAutenticacion(req)) {
      return res.redirect('/'); // Si ya está autenticado, no permite volver al login
    }
    const error = req.query.error || null; // Extrae mensaje de error si viene por URL
    return res.render('login', { error });
  }

  // RUTA POST LOGIN: Procesa el formulario, valida credenciales y crea el JWT
  @Post('login')
  async postLogin(@Body() body: any, @Res() res: Response) {
    const usuario = await this.appService.validarUsuario(body.username, body.password);
    if (!usuario) {
      return res.redirect('/login?error=Usuario o contrasenia incorrectos');
    }

    // Genera el token JWT incluyendo datos del usuario
    const token = this.jwtService.sign({ id: usuario.id, username: usuario.username });
    // Guarda el token en una cookie segura (httpOnly impide acceso desde JS del cliente)
    res.cookie('token', token, { httpOnly: true });
    return res.redirect('/');
  }

  // RUTA LOGOUT: Cierra la sesión eliminando la cookie del navegador
  @Get('logout')
  logout(@Res() res: Response) {
    res.clearCookie('token');
    return res.redirect('/login');
  }

  // RUTA AGREGAR: Recibe datos para crear un nuevo registro
  @Post('add')
  async agregar(@Body() body: any, @Req() req: Request, @Res() res: Response) {
    if (!this.verificarAutenticacion(req)) return res.redirect('/login');

    // Si el ID llega vacío, se omite para que SQLite autogenere el ID
    if (body.id === '') delete body.id;

    await this.appService.crear(body);
    return res.redirect('/');
  }

  // RUTA EDITAR: Actualiza un registro existente mediante su ID
  @Post('edit/:id')
  async editar(@Param('id') id: number, @Body() body: any, @Req() req: Request, @Res() res: Response) {
    if (!this.verificarAutenticacion(req)) return res.redirect('/login');
    await this.appService.actualizar(id, body);
    return res.redirect('/');
  }

  // RUTA ELIMINAR: Borra un registro basándose en su ID
  @Post('delete/:id')
  async eliminar(@Param('id') id: number, @Req() req: Request, @Res() res: Response) {
    if (!this.verificarAutenticacion(req)) return res.redirect('/login');
    await this.appService.eliminar(id);
    return res.redirect('/');
  }
}