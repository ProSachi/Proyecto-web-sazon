import { NavLink } from 'react-router-dom'
import { SECCIONES_COMUNIDAD, rutaSeccion } from '@/features/comunidad/data/seccionesComunidad'
import styles from './NavComunidad.module.css'

function NavComunidad({ contadores = {} }) {
  return (
    <nav className={styles.nav} aria-label="Secciones de Comunidad">
      <ul className={styles.lista}>
        {SECCIONES_COMUNIDAD.map((seccion) => {
          const { ruta, etiqueta, icono: Icono, contador } = seccion
          const valor = contadores[contador] ?? 0
          return (
            <li key={ruta}>
              <NavLink
                to={rutaSeccion(seccion)}
                className={({ isActive }) => [styles.enlace, isActive && styles.activo].filter(Boolean).join(' ')}
              >
                <Icono tamano={16} />
                {etiqueta}
                {valor > 0 && (
                  <span className={styles.contador} aria-label={`${valor} en ${etiqueta.toLowerCase()}`}>
                    {valor}
                  </span>
                )}
              </NavLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default NavComunidad
