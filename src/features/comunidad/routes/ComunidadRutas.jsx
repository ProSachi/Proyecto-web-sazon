import { Route, Routes } from 'react-router-dom'
import ComunidadLayout from '@/features/comunidad/pages/ComunidadLayout'
import ComunidadPage from '@/features/comunidad/pages/ComunidadPage'
import PerfilComunidadPage from '@/features/comunidad/pages/PerfilComunidadPage'
import RecetaComunidadPage from '@/features/comunidad/pages/RecetaComunidadPage'

function ComunidadRutas() {
  return (
    <Routes>
      <Route element={<ComunidadLayout />}>
        <Route index element={<ComunidadPage />} />
        <Route path="recetas/:idReceta" element={<RecetaComunidadPage />} />
        <Route path="perfil" element={<PerfilComunidadPage />} />
      </Route>
    </Routes>
  )
}

export default ComunidadRutas
