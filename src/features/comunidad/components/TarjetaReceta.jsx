import { Link } from 'react-router-dom'
import FavoritoReceta from '@/features/comunidad/components/FavoritoReceta'
import ImagenReceta from '@/features/comunidad/components/ImagenReceta'
import { IconoFlecha, IconoPersonas, IconoReloj } from '@/features/comunidad/components/Iconos'
import { useInclinacion3D } from '@/features/comunidad/hooks/useInclinacion3D'
import styles from './TarjetaReceta.module.css'

function TarjetaReceta({ receta, resumen, puesto }) {
  const inclinacion = useInclinacion3D()
  const ruta = `/comunidad/recetas/${receta.id}`

  return (
    <article className={styles['comunidad-receta-card']} aria-label={receta.nombre} {...inclinacion}>
      <div className={styles.portada}>
        <ImagenReceta src={receta.imagen} alt={receta.nombre} className={styles.foto} />
        <span className={styles.velo} aria-hidden="true" />
        <div className={styles.chips}>
          {puesto && <span className={styles.puesto}>#{puesto}</span>}
          <span className={styles.marca}>{receta.marca}</span>
        </div>
        <div className={styles.favorito}>
          <FavoritoReceta idReceta={receta.id} compacto />
        </div>
        <div className={styles.datos}>
          <span className={styles.dato}>
            <IconoReloj tamano={13} />
            {receta.tiempo}
          </span>
          <span className={styles.dato}>
            <IconoPersonas tamano={13} />
            {receta.porciones} porc.
          </span>
          {resumen && (
            <span className={styles.nota} aria-label={`Promedio ${resumen.promedio.toFixed(1)} de 5`}>
              ★ {resumen.promedio.toFixed(1)}
            </span>
          )}
        </div>
      </div>

      <div className={styles.cuerpo}>
        <span className={styles.categoria}>{receta.categoria}</span>
        <h3 className={styles.titulo}>{receta.nombre}</h3>
        <p className={styles.descripcion}>{receta.descripcion}</p>
        <footer className={styles.pie}>
          {resumen && (
            <span className={styles.votos}>
              {resumen.total} {resumen.total === 1 ? 'valoración' : 'valoraciones'}
            </span>
          )}
          <Link to={ruta} className={styles.enlace} aria-label={`Ver ${receta.nombre}`}>
            Ver receta
            <IconoFlecha tamano={14} />
          </Link>
        </footer>
      </div>
    </article>
  )
}

export default TarjetaReceta
