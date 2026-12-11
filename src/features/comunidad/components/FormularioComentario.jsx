import { useId, useState } from 'react'
import { useAuth } from '@/core/context/useAuth'
import styles from './FormularioComentario.module.css'

const ETIQUETAS_PUNTUACION = {
  1: 'Necesita mejorar',
  2: 'Regular',
  3: 'Buena',
  4: 'Muy buena',
  5: 'Excelente experiencia',
}

export default function FormularioComentario({
  idReceta,
  onCrearComentario,
  isSubmitting = false,
}) {
  const { user } = useAuth()
  const idTexto = useId()
  const [formData, setFormData] = useState(() => ({
    idReceta,
    idUsuario: String(user?.id ?? user?.name ?? 'invitado'),
    texto: '',
    puntuacion: 5,
  }))
  const [error, setError] = useState('')
  const [exito, setExito] = useState('')

  const actualizarCampo = (event) => {
    const { name, value } = event.target
    setFormData((actual) => ({
      ...actual,
      [name]: name === 'puntuacion' ? Number(value) : value,
    }))
    setError('')
    setExito('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setExito('')

    if (!formData.texto.trim()) {
      setError('Escribe tu opinión antes de publicar.')
      return
    }

    if (!Number.isInteger(formData.puntuacion) || formData.puntuacion < 1 || formData.puntuacion > 5) {
      setError('Selecciona una puntuación entre 1 y 5 estrellas.')
      return
    }

    try {
      await onCrearComentario({
        ...formData,
        texto: formData.texto.trim(),
      })
      setFormData((actual) => ({ ...actual, texto: '', puntuacion: 5 }))
      setExito('¡Gracias! Tu comentario fue publicado en la comunidad.')
    } catch (submissionError) {
      setError(
        submissionError?.message ||
          'No se pudo publicar tu comentario. Intenta de nuevo.',
      )
    }
  }

  return (
    <form className={styles['comunidad-comentario-formulario']} onSubmit={handleSubmit} noValidate>
      <div className={styles.encabezado}>
        <div className={styles.tituloGrupo}>
          <span className={styles.indicador} aria-hidden="true" />
          <h2>Calificar esta Creación</h2>
        </div>
        <span className={styles.etiquetaObligatoria}>Criterio obligatorio</span>
      </div>

      <input type="hidden" name="idReceta" value={formData.idReceta} />
      <input type="hidden" name="idUsuario" value={formData.idUsuario} />

      <fieldset className={styles.puntuacion}>
        <legend>¿Qué puntuación general otorgas?</legend>
        <div className={styles.estrellas} role="radiogroup" aria-label="Puntuación">
          {[1, 2, 3, 4, 5].map((valor) => (
            <label className={styles.opcionEstrella} key={valor}>
              <input
                type="radio"
                name="puntuacion"
                value={valor}
                checked={formData.puntuacion === valor}
                onChange={actualizarCampo}
                aria-label={`${valor} de 5 estrellas: ${ETIQUETAS_PUNTUACION[valor]}`}
                required={valor === 1}
              />
              <span aria-hidden="true">
                {valor <= formData.puntuacion ? '★' : '☆'}
              </span>
            </label>
          ))}
        </div>
        <p className={styles.etiquetaPuntuacion}>
          {formData.puntuacion}: {ETIQUETAS_PUNTUACION[formData.puntuacion]}
        </p>
      </fieldset>

      <div className={styles.campoOpinion}>
        <div className={styles.etiquetaOpinion}>
          <label htmlFor={idTexto}>
            Cuéntale a la comunidad tus trucos o variaciones:
          </label>
          <span aria-live="polite">{formData.texto.length} / 400</span>
        </div>
        <textarea
          id={idTexto}
          name="texto"
          value={formData.texto}
          onChange={actualizarCampo}
          maxLength={400}
          rows={5}
          required
          placeholder="¿Usaste menos sal? ¿Agregaste toque de Sello Rojo o Ducales molidas? Cuéntanos..."
        />
      </div>

      {error && (
        <p className={styles.alertaError} role="alert">
          {error}
        </p>
      )}
      {exito && (
        <p className={styles.alertaExito} role="status">
          {exito}
        </p>
      )}

      <div className={styles.pieFormulario}>
        <p>Cumple con la Política de Convivencia y Datos</p>
        <button
          className={styles.botonPublicar}
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Publicando...' : 'Publicar Valoración'}
        </button>
      </div>
    </form>
  )
}
