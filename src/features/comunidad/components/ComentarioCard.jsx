import styles from './ComentarioCard.module.css'

/**
 * @param {{ comentario?: { autor?: string, texto?: string, comentario?: string, calificacion?: number, estrellas?: number, rating?: number, fecha?: string, createdAt?: string } }} props
 */
function ComentarioCard({ comentario = {} }) {
  const autor = comentario.autor ?? 'Usuario'
  const texto = comentario.texto ?? comentario.comentario ?? ''
  const calificacion = Number(
    comentario.calificacion ?? comentario.estrellas ?? comentario.rating ?? 0,
  )
  const estrellasActivas = Number.isFinite(calificacion)
    ? Math.max(0, Math.min(5, Math.round(calificacion)))
    : 0
  const fecha = comentario.fecha ?? comentario.createdAt
  const fechaDate = fecha ? new Date(fecha) : null
  const fechaFormateada =
    fechaDate && !Number.isNaN(fechaDate.getTime())
      ? fechaDate.toLocaleDateString()
      : 'Fecha no disponible'
  const fechaDateTime =
    fechaDate && !Number.isNaN(fechaDate.getTime())
      ? fechaDate.toISOString()
      : undefined

  return (
    <article className={styles.comunidadComentarioCard}>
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
    </article>
  )
}

export default ComentarioCard
