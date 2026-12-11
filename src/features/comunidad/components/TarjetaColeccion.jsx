import { Link } from 'react-router-dom'
import ImagenReceta from '@/features/comunidad/components/ImagenReceta'
import { useInclinacion3D } from '@/features/comunidad/hooks/useInclinacion3D'
import { buscarReceta } from '@/features/comunidad/services/comunidad'
import styles from './TarjetaColeccion.module.css'

const MAXIMO_MOSAICO = 4

function TarjetaColeccion({ coleccion }) {
  const inclinacion = useInclinacion3D()
  const recetas = coleccion.recetas.map(buscarReceta).filter(Boolean)
  const mosaico = recetas.slice(0, MAXIMO_MOSAICO)

  return (
    <article className={styles['comunidad-coleccion-card']} aria-label={coleccion.nombre} {...inclinacion}>
      <div className={styles.mosaico} data-cantidad={mosaico.length}>
        {mosaico.length === 0 ? (
          <span className={styles.vacio}>Sin recetas aún</span>
        ) : (
          mosaico.map((receta) => (
            <ImagenReceta key={receta.id} src={receta.imagen} alt="" className={styles.celda} />
          ))
        )}
      </div>

      <div className={styles.cuerpo}>
        <p className={styles.meta}>
          <span className={styles.contador}>
            {recetas.length} {recetas.length === 1 ? 'receta' : 'recetas'}
          </span>
          {coleccion.privada ? 'Privada' : 'Pública'}
        </p>
        <h3 className={styles.nombre}>{coleccion.nombre}</h3>
        {coleccion.descripcion && <p className={styles.descripcion}>{coleccion.descripcion}</p>}
        {recetas.length > 0 && (
          <ul className={styles.recetas} aria-label={`Recetas de ${coleccion.nombre}`}>
            {recetas.map((receta) => (
              <li key={receta.id}>
                <Link to={`/comunidad/recetas/${receta.id}`}>{receta.nombre}</Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}

export default TarjetaColeccion
