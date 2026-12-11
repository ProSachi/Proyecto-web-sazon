import { useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { SECCIONES_COMUNIDAD, rutaSeccion } from '@/features/comunidad/data/seccionesComunidad'
import styles from './NavComunidad.module.css'

function NavComunidad({ contadores = {} }) {
  const navRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const nav = navRef.current
    const activo = nav?.querySelector('[aria-current="page"]')
    if (!nav || !activo) return
    const caja = nav.getBoundingClientRect()
    const enlace = activo.getBoundingClientRect()
    nav.scrollLeft += enlace.left - caja.left - (caja.width - enlace.width) / 2
  }, [pathname])

  return (
    <nav ref={navRef} className={styles.nav} aria-label="Secciones de Comunidad">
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
