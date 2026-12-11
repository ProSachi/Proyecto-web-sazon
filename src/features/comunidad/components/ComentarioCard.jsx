import { Link } from 'react-router-dom'
import { useInclinacion3D } from '@/features/comunidad/hooks/useInclinacion3D'
import { buscarReceta } from '@/features/comunidad/services/comunidad'
import styles from './ComentarioCard.module.css'

function ComentarioCard({ comentario = {}, conReceta = false }) {
  const inclinacion = useInclinacion3D(5)
  const autor = comentario.autor ?? 'Usuario'
  const texto = comentario.texto ?? comentario.comentario ?? ''
  const calificacion = Number(
    comentario.calificacion ?? comentario.puntuacion ?? comentario.estrellas ?? comentario.rating ?? 0,
  )
  const estrellasActivas = Number.isFinite(calificacion)
    ? Math.max(0, Math.min(5, Math.round(calificacion)))
    : 0
  const fecha = comentario.fecha ?? comentario.createdAt
  const foto = comentario.imagenUrl ?? comentario.imagen
  const receta = conReceta ? buscarReceta(comentario.idReceta) : null
  const fechaDate = fecha ? new Date(fecha) : null
  const fechaFormateada =
    fechaDate && !Number.isNaN(fechaDate.getTime())
      ? fechaDate.toLocaleDateString('es-CO')
      : fecha ?? 'Fecha no disponible'
  const fechaDateTime =
    fechaDate && !Number.isNaN(fechaDate.getTime())
      ? fechaDate.toISOString()
      : undefined

  return (
    <article className={styles['comunidad-comentario-card']} {...inclinacion}>
      <header className={styles.comentarioHeader}>
        <h3 className={styles.autor}>{autor}</h3>
        <span
          className={styles.estrellas}
          aria-label={`${estrellasActivas} de 5 estrellas`}
        >
          <span aria-hidden="true">
            {Array.from({ length: 5 }, (_, index) =>
              index < estrellasActivas ? '★' : '☆',
            ).join('')}
          </span>
        </span>
      </header>
      <time className={styles.fecha} dateTime={fechaDateTime}>
        {fechaFormateada}
      </time>
      <p className={styles.texto}>{texto}</p>
      {receta && (
        <Link to={`/comunidad/recetas/${receta.id}`} className={styles.receta}>
          {receta.nombre}
        </Link>
      )}
      {foto && (
        <figure className={styles.figura}>
          <img src={foto} alt={`Plato de ${autor}`} loading="lazy" />
        </figure>
      )}
    </article>
  )
}

export default ComentarioCard
