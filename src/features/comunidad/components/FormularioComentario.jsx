import { useEffect, useId, useRef, useState } from 'react'
import { useAuth } from '@/core/context/useAuth'
import { validarImagen } from '@/features/comunidad/utils/validarImagen'
import styles from './FormularioComentario.module.css'

const ETIQUETAS_PUNTUACION = {
  1: 'Necesita mejorar',
  2: 'Regular',
  3: 'Buena',
  4: 'Muy buena',
  5: 'Excelente experiencia',
}

function convertirArchivoADataUrl(archivo) {
  return new Promise((resolve, reject) => {
    const lector = new FileReader()
    lector.onload = () => {
      if (typeof lector.result === 'string') {
        resolve(lector.result)
      } else {
        reject(new Error('No se pudo leer la imagen adjunta.'))
      }
    }
    lector.onerror = () => {
      reject(lector.error ?? new Error('No se pudo leer la imagen adjunta.'))
    }
    lector.readAsDataURL(archivo)
  })
}

export default function FormularioComentario({
  idReceta,
  onCrearComentario,
  isSubmitting = false,
}) {
  const { user } = useAuth()
  const idTexto = useId()
  const inputImagenRef = useRef(null)
  const [formData, setFormData] = useState(() => ({
    idReceta,
    idUsuario: String(user?.id ?? user?.name ?? 'invitado'),
    texto: '',
    puntuacion: 5,
  }))
  const [archivo, setArchivo] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [error, setError] = useState('')
  const [exito, setExito] = useState('')

  useEffect(() => {
    if (previewUrl) {
      return () => URL.revokeObjectURL(previewUrl)
    }
    return undefined
  }, [previewUrl])

  const actualizarCampo = (event) => {
    const { name, value } = event.target
    setFormData((actual) => ({
      ...actual,
      [name]: name === 'puntuacion' ? Number(value) : value,
    }))
    setError('')
    setExito('')
  }

  const seleccionarImagen = (event) => {
    const imagenSeleccionada = event.target.files?.[0]
    if (!imagenSeleccionada) return

    const validacion = validarImagen(imagenSeleccionada)
    if (!validacion.esValida) {
      setArchivo(null)
      setPreviewUrl('')
      setError(validacion.error)
      event.target.value = ''
      return
    }

    setArchivo(imagenSeleccionada)
    setPreviewUrl(URL.createObjectURL(imagenSeleccionada))
    setError('')
    setExito('')
  }

  const quitarImagen = () => {
    setArchivo(null)
    setPreviewUrl('')
    setError('')
    if (inputImagenRef.current) inputImagenRef.current.value = ''
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setExito('')

    if (isSubmitting) return
    if (!formData.texto.trim()) {
      setError('Escribe tu opinión antes de publicar.')
      return
    }

    if (
      !Number.isInteger(formData.puntuacion) ||
      formData.puntuacion < 1 ||
      formData.puntuacion > 5
    ) {
      setError('Selecciona una puntuación entre 1 y 5 estrellas.')
      return
    }

    try {
      const datos = {
        ...formData,
        texto: formData.texto.trim(),
      }
      if (archivo) datos.imagen = await convertirArchivoADataUrl(archivo)

      await onCrearComentario(datos)
      setFormData((actual) => ({ ...actual, texto: '', puntuacion: 5 }))
      setArchivo(null)
      setPreviewUrl('')
      if (inputImagenRef.current) inputImagenRef.current.value = ''
      setExito('¡Gracias! Tu comentario fue publicado en la comunidad.')
    } catch (submissionError) {
      setError(
        submissionError?.response?.data?.message ||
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

      <section className={styles.cargaImagen} aria-labelledby="titulo-carga-imagen">
        <div className={styles.encabezadoCarga}>
          <h3 id="titulo-carga-imagen">Sube la foto de tu plato (Opcional)</h3>
          <span>+50 Pts Comunidad</span>
        </div>
        <input
          ref={inputImagenRef}
          className={styles.inputArchivo}
          type="file"
          name="imagen"
          accept="image/jpeg,image/png,image/webp"
          onChange={seleccionarImagen}
          hidden
        />
        <button
          className={styles.botonExaminar}
          type="button"
          onClick={() => inputImagenRef.current?.click()}
          disabled={isSubmitting}
        >
          Examinar
        </button>
        {archivo && previewUrl && (
          <div className={styles.vistaPrevia}>
            <img src={previewUrl} alt="Vista previa del plato" />
            <div className={styles.detalleArchivo}>
              <span className={styles.nombreArchivo}>{archivo.name}</span>
              <span>{(archivo.size / (1024 * 1024)).toFixed(2)} MB</span>
            </div>
            <button
              className={styles.botonQuitar}
              type="button"
              aria-label="Quitar foto"
              onClick={quitarImagen}
              disabled={isSubmitting}
            >
              ×
            </button>
          </div>
        )}
      </section>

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
