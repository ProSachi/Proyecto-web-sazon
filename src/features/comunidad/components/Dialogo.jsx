import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { IconoCerrar } from '@/features/comunidad/components/Iconos'
import styles from './Dialogo.module.css'

function Dialogo({ sobretitulo, titulo, icono, onCerrar, children }) {
  const idTitulo = useId()
  const cerrarRef = useRef(null)

  useEffect(() => {
    cerrarRef.current?.focus()
    const alPresionar = (evento) => {
      if (evento.key === 'Escape') onCerrar()
    }
    document.addEventListener('keydown', alPresionar)
    return () => document.removeEventListener('keydown', alPresionar)
  }, [onCerrar])

  return createPortal(
    <div
      className={styles.fondo}
      onClick={onCerrar}
      onPointerMove={(evento) => evento.stopPropagation()}
      role="presentation"
    >
      <div
        className={styles['comunidad-dialogo']}
        role="dialog"
        aria-modal="true"
        aria-labelledby={idTitulo}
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
        {children}
      </div>
    </div>,
    document.body,
  )
}

export default Dialogo
