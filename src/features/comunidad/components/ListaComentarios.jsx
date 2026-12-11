import ComentarioCard from './ComentarioCard'
import styles from './ListaComentarios.module.css'

function ListaComentarios({ comentarios, isLoading, error, empty, conReceta = false, idUsuarioActual, onEliminar }) {
  if (isLoading) {
    return (
      <p className={styles.estado} role="status">
        Cargando comentarios...
      </p>
    )
  }

  if (error) {
    return (
      <p className={styles.estadoError} role="alert">
        {error}
      </p>
    )
  }

  if (empty) {
    return <p className={styles.estado}>Aún no hay comentarios. ¡Comparte el primero!</p>
  }

  return (
    <ul className={styles.listaComentarios} aria-label="Comentarios de la comunidad">
      {comentarios.map((comentario) => (
        <li className={styles.itemComentario} key={comentario.id}>
          <ComentarioCard
            comentario={comentario}
            conReceta={conReceta}
            onEliminar={
              onEliminar && idUsuarioActual && comentario.idUsuario === idUsuarioActual ? onEliminar : undefined
            }
          />
        </li>
      ))}
    </ul>
  )
}

export default ListaComentarios
