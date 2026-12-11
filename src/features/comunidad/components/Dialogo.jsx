import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { IconoCerrar } from '@/features/comunidad/components/Iconos'
import styles from './Dialogo.module.css'

const ENFOCABLES = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

const mantenerFocoDentro = (evento, contenedor) => {
  const enfocables = [...(contenedor?.querySelectorAll(ENFOCABLES) ?? [])]
  if (enfocables.length === 0) return
  const primero = enfocables[0]
  const ultimo = enfocables[enfocables.length - 1]
  const fuera = !contenedor.contains(document.activeElement)
  if (evento.shiftKey && (document.activeElement === primero || fuera)) {
    evento.preventDefault()
    ultimo.focus()
  } else if (!evento.shiftKey && (document.activeElement === ultimo || fuera)) {
    evento.preventDefault()
    primero.focus()
  }
}

function Dialogo({ sobretitulo, titulo, descripcion, icono, onCerrar, children }) {
  const idTitulo = useId()
  const idDescripcion = useId()
  const cerrarRef = useRef(null)
  const dialogoRef = useRef(null)
  const onCerrarRef = useRef(onCerrar)

  useEffect(() => {
    onCerrarRef.current = onCerrar
  }, [onCerrar])

  useEffect(() => {
    const anterior = document.activeElement
    cerrarRef.current?.focus()
    const alPresionar = (evento) => {
      if (evento.key === 'Escape') onCerrarRef.current()
      if (evento.key === 'Tab') mantenerFocoDentro(evento, dialogoRef.current)
    }
    document.addEventListener('keydown', alPresionar)
    return () => {
      document.removeEventListener('keydown', alPresionar)
      if (anterior instanceof HTMLElement && anterior.isConnected) anterior.focus()
    }
  }, [])

  return createPortal(
    <div
      className={styles.fondo}
      onClick={onCerrar}
      onPointerMove={(evento) => evento.stopPropagation()}
      role="presentation"
    >
      <div
        ref={dialogoRef}
        className={styles['comunidad-dialogo']}
        role="dialog"
        aria-modal="true"
        aria-labelledby={idTitulo}
        aria-describedby={descripcion ? idDescripcion : undefined}
        onClick={(evento) => evento.stopPropagation()}
      >
        <header className={styles.cabecera}>
          <div>
            {sobretitulo && <p className={styles.sobretitulo}>{sobretitulo}</p>}
            <h2 id={idTitulo} className={styles.titulo}>
              {icono}
              {titulo}
            </h2>
          </div>
          <button ref={cerrarRef} type="button" className={styles.cerrar} onClick={onCerrar} aria-label="Cerrar">
            <IconoCerrar />
          </button>
        </header>
        {descripcion && (
          <p id={idDescripcion} className={styles.descripcion}>
            {descripcion}
          </p>
        )}
        {children}
      </div>
    </div>,
    document.body,
  )
}

export default Dialogo
