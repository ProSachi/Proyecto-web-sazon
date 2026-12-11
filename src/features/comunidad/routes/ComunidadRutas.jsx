import { Navigate, Route, Routes } from 'react-router-dom'
import { SECCION_INICIAL } from '@/features/comunidad/data/seccionesComunidad'
import ColeccionesPage from '@/features/comunidad/pages/ColeccionesPage'
import ComentariosPage from '@/features/comunidad/pages/ComentariosPage'
import ComunidadLayout from '@/features/comunidad/pages/ComunidadLayout'
import FavoritosPage from '@/features/comunidad/pages/FavoritosPage'
import ModeracionPage from '@/features/comunidad/pages/ModeracionPage'
import RecetaComunidadPage from '@/features/comunidad/pages/RecetaComunidadPage'
import ValoracionesPage from '@/features/comunidad/pages/ValoracionesPage'

function ComunidadRutas() {
  return (
    <Routes>
      <Route element={<ComunidadLayout />}>
        <Route index element={<Navigate to={SECCION_INICIAL} replace />} />
        <Route path="valoraciones" element={<ValoracionesPage />} />
        <Route path="comentarios" element={<ComentariosPage />} />
        <Route path="colecciones" element={<ColeccionesPage />} />
        <Route path="favoritos" element={<FavoritosPage />} />
        <Route path="moderacion" element={<ModeracionPage />} />
        <Route path="recetas/:idReceta" element={<RecetaComunidadPage />} />
        <Route path="*" element={<Navigate to={SECCION_INICIAL} replace />} />
      </Route>
    </Routes>
  )
}

export default ComunidadRutas
