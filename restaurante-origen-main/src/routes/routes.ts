export const RoutesPath = {
  home: '/',
  menu: '/menu',
  menuDetail: (id: string) => `/menu/${id}`,
  checkout: '/checkout',
  reserve: '/reservas',
  contact: '/contacto',
  reseñas: '/resenas', // usar ASCII por compatibilidad
  gestionReserva: '/gestion-reserva',
  adminLogin: '/admin-login',
  adminReservas: '/admin-reservas',
}
