import EncabezadoComunidad from '@/features/comunidad/components/EncabezadoComunidad'
import { IconoEstrella } from '@/features/comunidad/components/Iconos'
import RankingRecetas from '@/features/comunidad/components/RankingRecetas'
import SeccionTitulo from '@/features/comunidad/components/SeccionTitulo'
import SemillaComunidad from '@/features/comunidad/components/SemillaComunidad'
import {
  RECETAS_COMUNIDAD,
  USUARIOS_COMUNIDAD,
  VALORACIONES_COMUNIDAD,
} from '@/features/comunidad/services/comunidad'
import styles from './CalificacionesPage.module.css'

const RECETA_SEMILLA = RECETAS_COMUNIDAD[0]

function CalificacionesPage() {
  return (
    <section className={styles.module}>
      <EncabezadoComunidad
        etiqueta="Calificaciones · Comunidad"
        icono={<IconoEstrella lleno tamano={14} />}
        titulo="Califica y descubre"
        descripcion="Mira cómo valora la comunidad cada receta y entra a calificar las que ya preparaste."
      />

      <section className={styles.seccion} aria-labelledby="ranking-titulo">
        <SeccionTitulo
          id="ranking-titulo"
          sobretitulo="Valoraciones"
          titulo="Las mejor valoradas"
          complemento={`${RECETAS_COMUNIDAD.length} recetas`}
        />
        <RankingRecetas />
      </section>

      <SemillaComunidad
        valoraciones={VALORACIONES_COMUNIDAD}
        recetas={RECETAS_COMUNIDAD}
        usuarios={USUARIOS_COMUNIDAD}
        idReceta={RECETA_SEMILLA.id}
      />
    </section>
  )
}

export default CalificacionesPage
