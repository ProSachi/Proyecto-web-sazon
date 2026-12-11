import { useCallback, useState } from 'react'
import ModalReporte from '../components/ModalReporte'
import useReporte from '../hooks/useReporte'
import styles from './ComunidadPage.module.css'

const MOTIVOS_REPORTE = {
  'contenido-ofensivo': 'Contenido ofensivo',
  spam: 'Spam o contenido engañoso',
  'informacion-inadecuada': 'Información inadecuada',
  otro: 'Otro motivo',
}

function ComunidadPage() {
  const [isReporteOpen, setIsReporteOpen] = useState(false)
  const [errorReporte, setErrorReporte] = useState('')
  const [reporteEnviado, setReporteEnviado] = useState(false)
  const { reportes, isLoading, errorCarga, enviarReporte, isSubmitting } = useReporte()

  const abrirReporte = useCallback(() => {
    setErrorReporte('')
    setReporteEnviado(false)
    setIsReporteOpen(true)
  }, [])

  const cerrarReporte = useCallback(() => {
    setIsReporteOpen(false)
  }, [])

  const handleEnviarReporte = useCallback(async (reporte) => {
    setErrorReporte('')
    setReporteEnviado(false)

    try {
      await enviarReporte(reporte)
      setIsReporteOpen(false)
      setReporteEnviado(true)
    } catch (error) {
      const mensajeServidor = error?.response?.data?.message
      setErrorReporte(
        mensajeServidor || 'No fue posible enviar el reporte. Inténtalo nuevamente.',
      )
    }
  }, [enviarReporte])

  return (
    <section className={styles.module}>
      <h1>Comunidad y Reseñas</h1>
      <p>Comparte experiencias, puntúa preparaciones y sigue recomendaciones de otros usuarios.</p>
      <section className={styles.reportes} aria-labelledby="reportes-titulo">
        <h2 id="reportes-titulo">Reportes registrados (datos de demostración)</h2>
        {isLoading && <p aria-live="polite">Cargando reportes...</p>}
        {!isLoading && errorCarga && (
          <p className={styles.errorMessage} role="alert">
            {errorCarga}
          </p>
        )}
        {!isLoading && !errorCarga && reportes.length === 0 && (
          <p>No hay reportes registrados todavía.</p>
        )}
        {!isLoading && !errorCarga && reportes.length > 0 && (
          <ul className={styles.reportesLista}>
            {reportes.map((reporte) => (
              <li className={styles.reporte} key={reporte.id}>
                <h3>
                  {reporte.tipoContenido === 'receta' ? 'Receta' : 'Comentario'} · {reporte.estado}
                </h3>
                <p>
                  <strong>Motivo:</strong> {MOTIVOS_REPORTE[reporte.motivo] || reporte.motivo}
                </p>
                <p>{reporte.descripcion}</p>
                <time dateTime={reporte.creadoEn}>
                  {new Date(reporte.creadoEn).toLocaleDateString('es-CO')}
                </time>
              </li>
            ))}
          </ul>
        )}
      </section>
      <button
        className="comunidad-btnreportar"
        type="button"
        onClick={abrirReporte}
      >
        Reportar contenido
      </button>
      {reporteEnviado && (
        <p className={styles.successMessage} role="alert">
          Tu reporte fue recibido correctamente.
        </p>
      )}
      {isReporteOpen && (
        <ModalReporte
          error={errorReporte}
          isSubmitting={isSubmitting}
          onClose={cerrarReporte}
          onSubmit={handleEnviarReporte}
        />
      )}
    </section>
  )
}

export default ComunidadPage
