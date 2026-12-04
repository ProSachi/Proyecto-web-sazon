import { Link } from 'react-router-dom'
import { IconoCorazon } from '@/features/comunidad/components/Iconos'
import { useFavoritos } from '@/features/comunidad/hooks/useFavoritos'
import styles from './EnlacePerfil.module.css'

function EnlacePerfil() {
  const { total } = useFavoritos()

  return (
    <Link to="/comunidad/favoritos/perfil" className={styles['comunidad-enlace-perfil']}>
      <IconoCorazon lleno tamano={14} />
      Mi perfil
      {total > 0 && (
        <span className={styles.contador} aria-label={`${total} favoritos`}>
          {total}
        </span>
      )}
    </Link>
  )
}

export default EnlacePerfil
