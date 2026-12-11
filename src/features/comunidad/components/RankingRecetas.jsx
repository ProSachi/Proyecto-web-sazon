import { Link } from 'react-router-dom'
import EstadoVista from '@/features/comunidad/components/EstadoVista'
import { IconoFlecha } from '@/features/comunidad/components/Iconos'
import { useRankingRecetas } from '@/features/comunidad/hooks/useRankingRecetas'
import styles from './RankingRecetas.module.css'

function RankingRecetas() {
  const { ranking, cargando, error } = useRankingRecetas()

  if (cargando) return <EstadoVista tipo="cargando" mensaje="Cargando valoraciones…" />
  if (error) return <EstadoVista tipo="error" mensaje={error} />

  return (
    <ol className={styles['comunidad-ranking']} aria-label="Recetas mejor valoradas">
      {ranking.map(({ receta, resumen }, indice) => (
        <li key={receta.id} className={styles.fila}>
          <span className={styles.puesto} aria-hidden="true">
            {indice + 1}
          </span>
          <div className={styles.datos}>
            <Link to={`/comunidad/recetas/${receta.id}`} className={styles.nombre}>
              {receta.nombre}
            </Link>
            <span className={styles.meta}>
              {receta.marca} · {receta.categoria}
            </span>
          </div>
          <div className={styles.valoracion} aria-label={`Promedio ${resumen.promedio.toFixed(1)} de 5`}>
            <span className={styles.estrellas} aria-hidden="true">
              {'★'.repeat(Math.round(resumen.promedio))}
              {'☆'.repeat(5 - Math.round(resumen.promedio))}
            </span>
            <strong>{resumen.promedio.toFixed(1)}</strong>
            <span className={styles.meta}>
              {resumen.total} {resumen.total === 1 ? 'valoración' : 'valoraciones'}
            </span>
          </div>
          <Link
            to={`/comunidad/recetas/${receta.id}`}
            className={styles.calificar}
            aria-label={`Calificar ${receta.nombre}`}
          >
            Calificar
            <IconoFlecha tamano={14} />
          </Link>
        </li>
      ))}
    </ol>
  )
}

export default RankingRecetas
