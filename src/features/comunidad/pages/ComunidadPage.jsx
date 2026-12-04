import CalificadorEstrellas from '@/features/comunidad/components/CalificadorEstrellas'
import EncabezadoComunidad from '@/features/comunidad/components/EncabezadoComunidad'
import ListaComentarios from '@/features/comunidad/components/ListaComentarios'
import RejillaRecetas from '@/features/comunidad/components/RejillaRecetas'
import ResumenEstrellas from '@/features/comunidad/components/ResumenEstrellas'
import SeccionTitulo from '@/features/comunidad/components/SeccionTitulo'
import { RECETAS_DEMO } from '@/features/comunidad/data/recetasDemo'
import { useCalificar } from '@/features/comunidad/hooks/useCalificar'
import { usePromedioReceta } from '@/features/comunidad/hooks/usePromedioReceta'
import styles from './ComunidadPage.module.css'

const ID_RECETA_CALIFICACION = 128

const registrarCalificacion = async () => {}

function ComunidadPage() {
  const resumen = usePromedioReceta(ID_RECETA_CALIFICACION)
  const { calificar, enviando, error, mensaje } = useCalificar(registrarCalificacion)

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
        <SeccionTitulo
          id="calificacion-titulo"
          sobretitulo="Valoraciones"
          titulo="Pasta Penne Doria con Rodajas Ranchera Zenú"
        />
        <article className={styles.calificacion}>
          <ResumenEstrellas resumen={resumen} />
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
        <ListaComentarios idReceta={ID_RECETA_CALIFICACION} />
      </section>
    </section>
  )
}

export default ComunidadPage
