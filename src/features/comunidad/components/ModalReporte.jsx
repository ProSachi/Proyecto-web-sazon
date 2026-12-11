import { useEffect, useRef, useState } from 'react'
import styles from './ModalReporte.module.css'

function ModalReporte({ error = '', isSubmitting = false, onClose, onSubmit }) {
  const dialogRef = useRef(null)
  const tipoContenidoRef = useRef(null)
  const [tipoContenido, setTipoContenido] = useState('')
  const [motivo, setMotivo] = useState('')
  const [descripcion, setDescripcion] = useState('')

  useEffect(() => {
    const elementoAnterior = document.activeElement

    tipoContenidoRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key === 'Tab') {
        const elementosEnfocables = dialogRef.current?.querySelectorAll(
          'button:not([disabled]), select:not([disabled]), textarea:not([disabled])',
        )
        const primero = elementosEnfocables?.[0]
        const ultimo = elementosEnfocables?.[elementosEnfocables.length - 1]

        if (event.shiftKey && document.activeElement === primero) {
          event.preventDefault()
          ultimo?.focus()
        } else if (!event.shiftKey && document.activeElement === ultimo) {
          event.preventDefault()
          primero?.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      elementoAnterior?.focus()
    }
  }, [onClose])

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit({ tipoContenido, motivo, descripcion })
  }

  return (
    <div
      className={styles.backdrop}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <section
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-reporte-titulo"
        aria-describedby="modal-reporte-descripcion"
        ref={dialogRef}
      >
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Comunidad Sazón</p>
            <h2 id="modal-reporte-titulo">Reportar contenido</h2>
          </div>
          <button
            className={styles.closeButton}
            type="button"
            aria-label="Cerrar formulario de reporte"
            onClick={onClose}
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </header>

        <p className={styles.description} id="modal-reporte-descripcion">
          Cuéntanos qué debemos revisar en la receta o el comentario. Tu reporte ayuda a mantener una comunidad segura.
        </p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="reporte-tipo-contenido">Contenido que deseas reportar</label>
            <select
              ref={tipoContenidoRef}
              id="reporte-tipo-contenido"
              name="tipoContenido"
              value={tipoContenido}
              onChange={(event) => setTipoContenido(event.target.value)}
              required
            >
              <option value="" disabled>
                Selecciona el tipo de contenido
              </option>
              <option value="receta">Receta</option>
              <option value="comentario">Comentario</option>
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="reporte-motivo">Motivo del reporte</label>
            <select
              id="reporte-motivo"
              name="motivo"
              value={motivo}
              onChange={(event) => setMotivo(event.target.value)}
              required
            >
              <option value="" disabled>
                Selecciona un motivo
              </option>
              <option value="contenido-ofensivo">Contenido ofensivo</option>
              <option value="spam">Spam o contenido engañoso</option>
              <option value="informacion-inadecuada">Información inadecuada</option>
              <option value="otro">Otro motivo</option>
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="reporte-descripcion">Descripción detallada</label>
            <textarea
              id="reporte-descripcion"
              name="descripcion"
              value={descripcion}
              onChange={(event) => setDescripcion(event.target.value)}
              placeholder="Describe el problema e indica dónde aparece"
              rows="4"
              required
            />
          </div>

          {error && (
            <p className={styles.errorMessage} role="alert">
              {error}
            </p>
          )}

          <footer className={styles.actions}>
            <button className={styles.cancelButton} type="button" onClick={onClose}>
              Cancelar
            </button>
            <button className={styles.submitButton} type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Enviando...' : 'Enviar reporte'}
            </button>
          </footer>
        </form>
      </section>
    </div>
  )
}

export default ModalReporte
