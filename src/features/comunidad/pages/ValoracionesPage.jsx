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
import styles from './PaginaComunidad.module.css'

const RECETA_SEMILLA = RECETAS_COMUNIDAD[0]

function ValoracionesPage() {
  return (
    <section className={styles.pagina}>
      <EncabezadoComunidad
        etiqueta="Valoraciones · Comunidad"
        icono={<IconoEstrella lleno tamano={14} />}
        titulo="Califica y descubre"
        descripcion="Las recetas mejor valoradas por la comunidad. Entra a la que preparaste y deja tu reseña con estrellas: tu voto cuenta en el promedio."
      />

      <section className={styles.seccion} aria-labelledby="ranking-titulo">
        <SeccionTitulo
          id="ranking-titulo"
          sobretitulo="Ranking ponderado"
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

export default ValoracionesPage
