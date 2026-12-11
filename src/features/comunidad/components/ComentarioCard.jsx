import styles from './ComentarioCard.module.css'

function formatearFecha(fecha) {
  const fechaValida = new Date(fecha)
  return Number.isNaN(fechaValida.getTime())
    ? 'Fecha no disponible'
    : fechaValida.toLocaleDateString('es-CO')
}

export default function ComentarioCard({ comentario }) {
  const autor =
    comentario.autor ??
    comentario.nombreUsuario ??
    'Usuario de la comunidad'
  const fotoSrc = comentario.imagenUrl || comentario.imagen
  const puntuacion = Math.min(
    5,
    Math.max(0, Number(comentario.puntuacion) || 0),
  )
  const fecha = comentario.fecha ?? comentario.createdAt

  return (
    <article className={styles.comentario}>
      <div className={styles.detalleComentario}>
        <p className={styles.autor}>{autor}</p>
        <time dateTime={fecha}>{formatearFecha(fecha)}</time>
      </div>
      <p className={styles.textoComentario}>{comentario.texto}</p>
      <p className={styles.puntuacionComentario}>
        {'★'.repeat(puntuacion)}
        <span className={styles.etiquetaAccesible}>
          {comentario.puntuacion} de 5 estrellas
        </span>
      </p>
      {Boolean(comentario.imagenUrl || comentario.imagen) && (
        <figure className={styles.figura}>
          <img
            src={fotoSrc}
            alt={`Plato de ${autor}`}
            loading="lazy"
          />
        </figure>
      )}
    </article>
  )
}
