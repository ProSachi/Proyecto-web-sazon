import ComentarioCard from '@/features/comunidad/components/ComentarioCard'
import FormularioComentario from '@/features/comunidad/components/FormularioComentario'
import { useComentarios } from '@/features/comunidad/hooks/useComentarios'
import styles from './ComunidadPage.module.css'

function ComunidadPage() {
  const {
    comentarios,
    isLoading,
    isSubmitting,
    error,
    empty,
    agregarComentario,
  } = useComentarios()

  return (
    <main className={styles.comunidad}>
      <section className={styles.introduccion}>
        <p className={styles.sobrelinea}>COMUNIDAD &amp; CO-CREACIÓN</p>
        <h1>Comunidad y Reseñas</h1>
        <p>
          Comparte experiencias, puntúa preparaciones y descubre las ideas de
          otros cocineros.
        </p>
      </section>

      <FormularioComentario
        onCrearComentario={agregarComentario}
        isSubmitting={isSubmitting}
      />

      <section
        className={styles.seccionComentarios}
        aria-labelledby="titulo-comentarios"
      >
        <div className={styles.encabezadoComentarios}>
          <h2 id="titulo-comentarios">Experiencias de la comunidad</h2>
          <span>{comentarios.length} valoraciones</span>
        </div>

        {isLoading && <p className={styles.estado}>Cargando comentarios...</p>}
        {!isLoading && error && (
          <p className={styles.estadoError} role="alert">
            {error}
          </p>
        )}
        {empty && (
          <p className={styles.estado}>
            Aún no hay valoraciones. ¡Comparte la primera!
          </p>
        )}
        {!isLoading && comentarios.length > 0 && (
          <ul className={styles.listaComentarios}>
            {comentarios.map((comentario, index) => (
              <li key={comentario.id ?? `${comentario.idUsuario}-${index}`}>
                <ComentarioCard comentario={comentario} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default ComunidadPage
