import FormularioComentario from '@/features/comunidad/components/FormularioComentario'
import { useComentarios } from '@/features/comunidad/hooks/useComentarios'
import styles from './ComunidadPage.module.css'

function formatearFecha(fecha) {
  const fechaValida = new Date(fecha)
  return Number.isNaN(fechaValida.getTime())
    ? 'Fecha no disponible'
    : fechaValida.toLocaleDateString('es-CO')
}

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

      <section className={styles.seccionComentarios} aria-labelledby="titulo-comentarios">
        <div className={styles.encabezadoComentarios}>
          <h2 id="titulo-comentarios">Experiencias de la comunidad</h2>
          <span>{comentarios.length} valoraciones</span>
        </div>

        {isLoading && (
          <p className={styles.estado}>Cargando comentarios...</p>
        )}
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
              <li
                className={styles.comentario}
                key={comentario.id ?? `${comentario.idUsuario}-${index}`}
              >
                <div className={styles.detalleComentario}>
                  <p className={styles.autor}>
                    {comentario.autor ??
                      comentario.nombreUsuario ??
                      'Usuario de la comunidad'}
                  </p>
                  <time dateTime={comentario.fecha ?? comentario.createdAt}>
                    {formatearFecha(comentario.fecha ?? comentario.createdAt)}
                  </time>
                </div>
                <p className={styles.textoComentario}>{comentario.texto}</p>
                <p className={styles.puntuacionComentario}>
                  {'★'.repeat(
                    Math.min(5, Math.max(0, Number(comentario.puntuacion) || 0)),
                  )}
                  <span className={styles.etiquetaAccesible}>
                    {comentario.puntuacion} de 5 estrellas
                  </span>
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default ComunidadPage
