import { Route, Routes } from 'react-router-dom'
import AppLayout from '../layouts/App.layout'

import Home from '../pages/Home'
import Menu from '../pages/Menu'
import MenuDetail from '../pages/MenuDetail'
import CheckOut from '../pages/CheckOut'
import Reserve from '../pages/Reserve'
import Contact from '../pages/Contact'
import Resenas from '../pages/Resenas'
import GestionReserva from '../pages/GestionReserva'
import AdminReservas from '../pages/AdminReservas'
import AdminLogin from '../pages/AdminLogin'

import { RoutesPath } from './routes'

export default function MainRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path={RoutesPath.home} element={<Home />} />
        <Route path={RoutesPath.menu} element={<Menu />} />
        <Route path={RoutesPath.menuDetail(':id')} element={<MenuDetail />} />
        <Route path={RoutesPath.checkout} element={<CheckOut />} />
        <Route path={RoutesPath.reserve} element={<Reserve />} />
        <Route path={RoutesPath.contact} element={<Contact />} />
        <Route path={RoutesPath.reseñas} element={<Resenas />} />
        <Route path="/gestion-reserva" element={<GestionReserva />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-reservas" element={<AdminReservas />} />
      </Route>
    </Routes>
  )
}
