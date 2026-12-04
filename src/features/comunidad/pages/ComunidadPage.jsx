import { useAuth } from '@/core/context/useAuth'
import CalificadorEstrellas from '@/features/comunidad/components/CalificadorEstrellas'
import EncabezadoComunidad from '@/features/comunidad/components/EncabezadoComunidad'
import ListaComentarios from '@/features/comunidad/components/ListaComentarios'
import RejillaRecetas from '@/features/comunidad/components/RejillaRecetas'
import ResumenEstrellas from '@/features/comunidad/components/ResumenEstrellas'
import SeccionTitulo from '@/features/comunidad/components/SeccionTitulo'
import SemillaComunidad from '@/features/comunidad/components/SemillaComunidad'
import { RECETAS_DEMO } from '@/features/comunidad/data/recetasDemo'
import { useCalificar } from '@/features/comunidad/hooks/useCalificar'
import { usePromedioReceta } from '@/features/comunidad/hooks/usePromedioReceta'
import {
  RECETAS_COMUNIDAD,
  USUARIOS_COMUNIDAD,
  VALORACIONES_COMUNIDAD,
} from '@/features/comunidad/services/comunidad'
import { comunidadService } from '@/features/comunidad/services/comunidadService'
import styles from './ComunidadPage.module.css'

const RECETA_CALIFICACION = RECETAS_COMUNIDAD[0]

function ComunidadPage() {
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
        titulo="Comunidad y Reseñas"
        descripcion="Comparte experiencias, puntúa preparaciones y sigue recomendaciones de otros usuarios."
      />

      <section className={styles.seccion} aria-labelledby="recetas-titulo">
        <SeccionTitulo
          id="recetas-titulo"
          sobretitulo="Lo que se cocina hoy"
          titulo="Recetas de la comunidad"
          complemento={`${RECETAS_DEMO.length} recetas`}
        />
        <RejillaRecetas recetas={RECETAS_DEMO} etiqueta="Recetas de la comunidad" />
      </section>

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

      <section className={styles.seccion} aria-labelledby="resenas-titulo">
        <SeccionTitulo id="resenas-titulo" sobretitulo="Experiencias reales" titulo="Reseñas de la comunidad" />
        <ListaComentarios idReceta={RECETA_CALIFICACION.id} />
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

export default ComunidadPage
