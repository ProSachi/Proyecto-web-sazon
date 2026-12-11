import { Link } from 'react-router-dom'
import ConfirmarEliminar from '@/features/comunidad/components/ConfirmarEliminar'
import { IconoCarpeta, IconoCerrar } from '@/features/comunidad/components/Iconos'
import ImagenReceta from '@/features/comunidad/components/ImagenReceta'
import { useInclinacion3D } from '@/features/comunidad/hooks/useInclinacion3D'
import { buscarReceta } from '@/features/comunidad/services/comunidad'
import styles from './TarjetaColeccion.module.css'

const CELDAS_MOSAICO = 4

const armarMosaico = (recetas) => {
  const sobrantes = recetas.length - CELDAS_MOSAICO
  const visibles = sobrantes > 0 ? recetas.slice(0, CELDAS_MOSAICO - 1) : recetas
  const celdas = visibles.map((receta) => ({ tipo: 'receta', clave: `r-${receta.id}`, receta }))
  if (sobrantes > 0) celdas.push({ tipo: 'mas', clave: 'mas', cantidad: sobrantes + 1 })
  while (celdas.length < CELDAS_MOSAICO) celdas.push({ tipo: 'libre', clave: `l-${celdas.length}` })
  return celdas
}

function TarjetaColeccion({ coleccion, onEliminar, onQuitarReceta }) {
  const inclinacion = useInclinacion3D()
  const recetas = coleccion.recetas.map(buscarReceta).filter(Boolean)
  const mosaico = armarMosaico(recetas)

  return (
    <article className={styles['comunidad-coleccion-card']} aria-label={coleccion.nombre} {...inclinacion}>
      <div className={styles.mosaico} aria-hidden="true">
        {mosaico.map((celda) => {
          if (celda.tipo === 'receta') {
            return (
              <ImagenReceta
                key={celda.clave}
                src={celda.receta.imagen}
                alt=""
                sizes="(min-width: 768px) 11rem, 50vw"
                className={styles.celda}
              />
            )
          }
          if (celda.tipo === 'mas') {
            return (
              <span key={celda.clave} className={`${styles.celda} ${styles.mas}`}>
                +{celda.cantidad}
              </span>
            )
          }
          return (
            <span key={celda.clave} className={`${styles.celda} ${styles.libre}`}>
              <IconoCarpeta tamano={20} />
            </span>
          )
        })}
        {recetas.length === 0 && <span className={styles.vacio}>Sin recetas aún</span>}
      </div>

      <div className={styles.cuerpo}>
        <p className={styles.meta}>
          <span className={styles.contador}>
            {recetas.length} {recetas.length === 1 ? 'receta' : 'recetas'}
          </span>
          {coleccion.privada ? 'Privada' : 'Pública'}
        </p>
        <div className={styles.titulo}>
          <h3 className={styles.nombre}>{coleccion.nombre}</h3>
          {onEliminar && (
            <ConfirmarEliminar
              compacto
              etiqueta={`Eliminar colección ${coleccion.nombre}`}
              titulo="Eliminar colección"
              mensaje={`¿Eliminar «${coleccion.nombre}»? Las recetas seguirán en la comunidad; solo se borra la colección.`}
              onConfirmar={() => onEliminar(coleccion)}
            />
          )}
        </div>
        {coleccion.descripcion && <p className={styles.descripcion}>{coleccion.descripcion}</p>}
        {recetas.length > 0 && (
          <ul className={styles.recetas} aria-label={`Recetas de ${coleccion.nombre}`}>
            {recetas.map((receta) => (
              <li key={receta.id} className={styles.chip}>
                <Link to={`/comunidad/recetas/${receta.id}`}>{receta.nombre}</Link>
                {onQuitarReceta && (
                  <button
                    type="button"
                    className={styles.quitar}
                    aria-label={`Quitar ${receta.nombre} de ${coleccion.nombre}`}
                    title="Quitar de la colección"
                    onClick={() => onQuitarReceta(coleccion, receta.id)}
                  >
                    <IconoCerrar tamano={12} />
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}

export default TarjetaColeccion
