import { Outlet } from 'react-router-dom'
import { useAuth } from '@/core/context/useAuth'
import MigaComunidad from '@/features/comunidad/components/MigaComunidad'
import { FavoritosProvider } from '@/features/comunidad/context/FavoritosProvider'
import styles from './ComunidadLayout.module.css'

function ComunidadLayout() {
  const { user } = useAuth()
  const idUsuario = String(user?.id ?? user?.name ?? 'invitado')

  return (
    <FavoritosProvider idUsuario={idUsuario}>
      <MigaComunidad />
      <div className={styles.modulo}>
        <Outlet />
      </div>
    </FavoritosProvider>
  )
}

export default ComunidadLayout
