import { IconoChat } from '@/features/comunidad/components/Iconos'
import RellenoRejilla from '@/features/comunidad/components/RellenoRejilla'
import { useHuecosRejilla } from '@/features/comunidad/hooks/useHuecosRejilla'
import ComentarioCard from './ComentarioCard'
import styles from './ListaComentarios.module.css'

const RELLENO_POR_DEFECTO = {
  titulo: '¿Ya preparaste alguna receta?',
  mensaje: 'Entra a la receta, califícala con estrellas y comparte una foto de tu plato.',
  ruta: '/comunidad/valoraciones',
  accion: 'Elegir receta',
}

function ListaComentarios({
  comentarios,
  isLoading,
  error,
  empty,
  conReceta = false,
  idUsuarioActual,
  onEliminar,
  relleno = RELLENO_POR_DEFECTO,
}) {
  const { ref, huecos } = useHuecosRejilla(comentarios?.length ?? 0)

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
    <ul ref={ref} className={styles.listaComentarios} aria-label="Comentarios de la comunidad">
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
      <RellenoRejilla huecos={huecos} icono={<IconoChat tamano={22} />} {...relleno} />
    </ul>
  )
}

export default ListaComentarios
