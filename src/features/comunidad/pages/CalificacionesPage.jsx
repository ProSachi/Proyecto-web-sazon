import { useAuth } from '@/core/context/useAuth'
import CalificadorEstrellas from '@/features/comunidad/components/CalificadorEstrellas'
import EncabezadoComunidad from '@/features/comunidad/components/EncabezadoComunidad'
import { IconoEstrella } from '@/features/comunidad/components/Iconos'
import ResumenEstrellas from '@/features/comunidad/components/ResumenEstrellas'
import SeccionTitulo from '@/features/comunidad/components/SeccionTitulo'
import SemillaComunidad from '@/features/comunidad/components/SemillaComunidad'
import { useCalificar } from '@/features/comunidad/hooks/useCalificar'
import { usePromedioReceta } from '@/features/comunidad/hooks/usePromedioReceta'
import {
  RECETAS_COMUNIDAD,
  USUARIOS_COMUNIDAD,
  VALORACIONES_COMUNIDAD,
} from '@/features/comunidad/services/comunidad'
import { comunidadService } from '@/features/comunidad/services/comunidadService'
import styles from './CalificacionesPage.module.css'

const RECETA_CALIFICACION = RECETAS_COMUNIDAD[0]

function CalificacionesPage() {
  const { user } = useAuth()
  const idUsuario = user?.id ?? 1
  const nombreUsuario = user?.name ?? 'Invitado Sazón'

  const {
    resumen,
    cargando: cargandoResumen,
    error: errorResumen,
    aplicarCalificacionOptimista,
    recargar,
  } = usePromedioReceta(RECETA_CALIFICACION.id)

  const { calificar, enviando, error, mensaje } = useCalificar(async (calificacion) => {
    aplicarCalificacionOptimista(calificacion)
    try {
      return await comunidadService.enviarCalificacion({
        idReceta: RECETA_CALIFICACION.id,
        idUsuario,
        puntuacion: calificacion,
      })
    } finally {
      await recargar()
    }
  })

  return (
    <section className={styles.module}>
      <EncabezadoComunidad
        etiqueta="Calificaciones · Comunidad"
        icono={<IconoEstrella lleno tamano={14} />}
        titulo="Califica y descubre"
        descripcion="Puntúa las preparaciones de 1 a 5 estrellas y mira cómo las valora el resto de la comunidad."
      />

      <section className={styles.seccion} aria-labelledby="calificacion-titulo">
        <SeccionTitulo id="calificacion-titulo" sobretitulo="Valoraciones" titulo={RECETA_CALIFICACION.nombre} />
        <article className={styles.calificacion}>
          <ResumenEstrellas resumen={resumen} cargando={cargandoResumen} error={errorResumen} />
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
      </section>

      <SemillaComunidad
        valoraciones={VALORACIONES_COMUNIDAD}
        recetas={RECETAS_COMUNIDAD}
        usuarios={USUARIOS_COMUNIDAD}
        idReceta={RECETA_CALIFICACION.id}
      />
    </section>
  )
}

export default CalificacionesPage
