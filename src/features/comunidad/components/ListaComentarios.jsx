import { useComentarios } from '@/features/comunidad/hooks/useComentarios'
import ComentarioCard from './ComentarioCard'
import styles from './ListaComentarios.module.css'

/**
 * @param {{ idReceta?: string | number }} props
 */
function ListaComentarios({ idReceta }) {
  const { comentarios, isLoading, error, empty } = useComentarios(idReceta)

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
    return <p className={styles.estado}>Aún no hay comentarios para mostrar.</p>
  }

  return (
    <ul className={styles.listaComentarios}>
      {comentarios.map((comentario) => (
        <li className={styles.itemComentario} key={comentario.id}>
          <ComentarioCard comentario={comentario} />
        </li>
      ))}
    </ul>
  )
}

export default ListaComentarios
