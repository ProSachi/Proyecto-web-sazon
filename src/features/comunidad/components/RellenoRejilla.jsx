import { Link } from 'react-router-dom'
import { IconoFlecha } from '@/features/comunidad/components/Iconos'
import styles from './RellenoRejilla.module.css'

function RellenoRejilla({ huecos, icono, titulo, mensaje, ruta, accion }) {
  if (huecos <= 0) return null

  return (
    <li className={styles['comunidad-relleno']} style={{ gridColumn: `span ${huecos}` }} data-huecos={huecos}>
      <span className={styles.icono} aria-hidden="true">
        {icono}
      </span>
      <div className={styles.texto}>
        <p className={styles.titulo}>{titulo}</p>
        {mensaje && <p className={styles.mensaje}>{mensaje}</p>}
      </div>
      {ruta && accion && (
        <Link to={ruta} className={styles.accion}>
          {accion}
          <IconoFlecha tamano={14} />
        </Link>
      )}
    </li>
  )
}

export default RellenoRejilla
