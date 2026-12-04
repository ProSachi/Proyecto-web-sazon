import { Navigate, Route, Routes } from 'react-router-dom'
import CalificacionesPage from '@/features/comunidad/pages/CalificacionesPage'
import ComentariosPage from '@/features/comunidad/pages/ComentariosPage'
import ComunidadLayout from '@/features/comunidad/pages/ComunidadLayout'
import FavoritosPage from '@/features/comunidad/pages/FavoritosPage'
import PerfilComunidadPage from '@/features/comunidad/pages/PerfilComunidadPage'
import RecetaComunidadPage from '@/features/comunidad/pages/RecetaComunidadPage'

function ComunidadRutas() {
  return (
    <Routes>
      <Route element={<ComunidadLayout />}>
        <Route index element={<Navigate to="favoritos" replace />} />
        <Route path="favoritos">
          <Route index element={<FavoritosPage />} />
          <Route path="recetas/:idReceta" element={<RecetaComunidadPage />} />
          <Route path="perfil" element={<PerfilComunidadPage />} />
        </Route>
        <Route path="calificaciones" element={<CalificacionesPage />} />
        <Route path="comentarios" element={<ComentariosPage />} />
        <Route path="*" element={<Navigate to="favoritos" replace />} />
      </Route>
    </Routes>
  )
}

export default ComunidadRutas
