import styles from './ResumenEstrellas.module.css'

const ResumenEstrellas = ({ resumen, cargando = false, error = null }) => {
  if (cargando) {
    return (
      <section className={`${styles['comunidad-estrellas-resumen']} ${styles.estado}`} aria-live="polite">
        <p>Cargando valoraciones...</p>
      </section>
    )
  }

  if (error) {
    return (
      <section className={`${styles['comunidad-estrellas-resumen']} ${styles.estado}`} role="alert">
        <p>{error}</p>
      </section>
    )
  }

  const { promedio = 0, total = 0, distribucion = {}, texto } = resumen || {}

  const textoResumen =
    texto || `${promedio.toFixed(1)} · ${total} ${total === 1 ? 'valoración' : 'valoraciones'}`

  return (
    <section
      className={styles['comunidad-estrellas-resumen']}
      aria-label={`Promedio ${promedio.toFixed(1)} de 5 estrellas`}
    >
      <div className={styles.promedio}>
        <strong>{promedio.toFixed(1)}</strong>
        <div className={styles.estrellas} aria-hidden="true">
          {'★'.repeat(Math.round(promedio))}
          {'☆'.repeat(5 - Math.round(promedio))}
        </div>
        <span>{textoResumen}</span>
      </div>

      <div className={styles.distribucion}>
        {[5, 4, 3, 2, 1].map((estrella) => {
          const cantidad = distribucion[estrella] || 0

          return (
            <div className={styles.fila} key={estrella}>
              <span>{estrella} ★</span>
              <meter
                className={styles.barra}
                min={0}
                max={total || 1}
                value={cantidad}
                aria-label={`${cantidad} valoraciones de ${estrella} estrellas`}
              />
              <span>{cantidad}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default ResumenEstrellas
