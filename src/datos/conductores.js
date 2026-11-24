// Conductores iniciales (semilla). Se cargan a localStorage (lc_conductores) solo la primera vez.
// Cada conductor puede iniciar sesión con su correo y contraseña.
export const CONDUCTORES = [
  {
    id: 'COND-01',
    nombre: 'Giovanny gonzalez',
    documento: 'CC 1.000.000.001',
    correo: 'conductor@logisticargo.com',
    password: '123',
    telefono: '310 000 0002',
    licencia: 'C2 · Vigente 2028',
    vehiculoAsignado: 'ABC-123 (F-350)',
    viajes: 0,
    calificacion: 5.0,
    estado: 'Disponible',
    rol: 'conductor'
  },
  {
    id: 'COND-02',
    nombre: 'Javier Morales',
    documento: 'CC 1.022.418.903',
    correo: 'javier@logisticargo.com',
    password: '123',
    telefono: '312 789 4410',
    licencia: 'C2 · Vigente 2029',
    vehiculoAsignado: 'XYZ-789 (NPR)',
    viajes: 28,
    calificacion: 4.9,
    estado: 'Disponible',
    rol: 'conductor'
  },
  {
    id: 'COND-03',
    nombre: 'Carlos Méndez',
    documento: 'CC 80.745.112',
    correo: 'carlos.mendez@logisty.com',
    password: '123',
    telefono: '314 620 8841',
    licencia: 'C2 · Vigente 2027',
    vehiculoAsignado: 'KLM-456 (NHR)',
    viajes: 24,
    calificacion: 4.8,
    estado: 'Disponible',
    rol: 'conductor'
  },
  {
    id: 'COND-04',
    nombre: 'Andrés Villalobos',
    documento: 'CC 1.018.490.335',
    correo: 'andres.villalobos@logisty.com',
    password: '123',
    telefono: '320 915 4402',
    licencia: 'C3 · Vigente 2029',
    vehiculoAsignado: 'JTR-912 (FVR)',
    viajes: 31,
    calificacion: 5.0,
    estado: 'Disponible',
    rol: 'conductor'
  }
];
