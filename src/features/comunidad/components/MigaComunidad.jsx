import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { SECCIONES_COMUNIDAD, rutaSeccion } from '@/features/comunidad/data/seccionesComunidad'
import { construirMiga } from '@/features/comunidad/utils/construirMiga'
import styles from './MigaComunidad.module.css'

export const ID_SLOT_MIGA = 'sazon-miga-modulo'

const NO_BUSCADO = undefined

function SelectorTabla({ paso, esActual }) {
  const ref = useRef(null)

  useEffect(() => {
    const cerrar = (evento) => {
      const detalles = ref.current
      if (!detalles?.open) return
      if (evento.type === 'keydown' ? evento.key === 'Escape' : !detalles.contains(evento.target)) {
        detalles.open = false
      }
    }
    document.addEventListener('pointerdown', cerrar)
    document.addEventListener('keydown', cerrar)
    return () => {
      document.removeEventListener('pointerdown', cerrar)
      document.removeEventListener('keydown', cerrar)
    }
  }, [])

  return (
    <details ref={ref} className={styles.selector}>
      <summary
        className={esActual ? styles.actual : styles.enlace}
        aria-current={esActual ? 'page' : undefined}
        data-paso
      >
        {paso.etiqueta}
        <span className={styles.flecha} aria-hidden="true" />
      </summary>
      <ul className={styles.menu} aria-label="Tablas de Comunidad">
        {SECCIONES_COMUNIDAD.map(({ ruta, etiqueta, icono: Icono }) => (
          <li key={ruta}>
            <NavLink
              to={rutaSeccion({ ruta })}
              className={({ isActive }) => [styles.opcion, isActive && styles.opcionActiva].filter(Boolean).join(' ')}
            >
              <Icono tamano={16} />
              {etiqueta}
            </NavLink>
          </li>
        ))}
      </ul>
    </details>
  )
}

function PasosMiga({ pasos, pathname }) {
  return (
    <nav className={styles['comunidad-miga']} aria-label="Miga de pan de Comunidad">
      <ol className={styles.lista}>
        {pasos.map((paso, indice) => {
          const esActual = indice === pasos.length - 1
          return (
            <li key={paso.ruta} className={styles.paso}>
              {paso.esTabla ? (
                <SelectorTabla key={pathname} paso={paso} esActual={esActual} />
              ) : esActual ? (
                <span className={styles.actual} aria-current="page" data-paso>
                  {paso.etiqueta}
                </span>
              ) : (
                <Link to={paso.ruta} className={styles.enlace} data-paso>
                  {paso.etiqueta}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

function MigaComunidad() {
  const { pathname } = useLocation()
  const [slot, setSlot] = useState(NO_BUSCADO)
  const buscarSlot = useCallback((nodo) => {
    if (nodo) setSlot(document.getElementById(ID_SLOT_MIGA))
  }, [])

  const miga = <PasosMiga pasos={construirMiga(pathname).slice(1)} pathname={pathname} />

  if (slot === NO_BUSCADO) return <span ref={buscarSlot} hidden />
  return slot ? createPortal(miga, slot) : miga
}

export default MigaComunidad
