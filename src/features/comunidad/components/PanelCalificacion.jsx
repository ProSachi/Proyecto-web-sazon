import { useAuth } from '@/core/context/useAuth'
import CalificadorEstrellas from '@/features/comunidad/components/CalificadorEstrellas'
import ResumenEstrellas from '@/features/comunidad/components/ResumenEstrellas'
import { useCalificar } from '@/features/comunidad/hooks/useCalificar'
import { usePromedioReceta } from '@/features/comunidad/hooks/usePromedioReceta'
import { comunidadService } from '@/features/comunidad/services/comunidadService'
import styles from './PanelCalificacion.module.css'

function PanelCalificacion({ idReceta }) {
  const { user } = useAuth()
  const idUsuario = user?.id ?? user?.name ?? 'invitado'
  const nombreUsuario = user?.name ?? 'Invitado Sazón'

  const { resumen, cargando, error: errorResumen, aplicarCalificacionOptimista, recargar } =
    usePromedioReceta(idReceta)

  const { calificar, enviando, error, mensaje } = useCalificar(async (calificacion) => {
    aplicarCalificacionOptimista(calificacion)
    try {
      return await comunidadService.enviarCalificacion({ idReceta, idUsuario, puntuacion: calificacion })
    } finally {
      await recargar()
    }
  })

  return (
    <article className={styles['comunidad-panel-calificacion']}>
      <ResumenEstrellas resumen={resumen} cargando={cargando} error={errorResumen} />
      <p className={styles.usuario}>
        Calificando como <strong>{nombreUsuario}</strong>
      </p>
      <CalificadorEstrellas onCalificar={calificar} enviando={enviando} />
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      {mensaje && (
        <p className={styles.mensaje} role="status">
          {mensaje}
        </p>
      )}
    </article>
  )
}

export default PanelCalificacion
