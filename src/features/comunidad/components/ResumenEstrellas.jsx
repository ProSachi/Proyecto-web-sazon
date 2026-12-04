import styles from './ResumenEstrellas.module.css'

const ResumenEstrellas = ({ resumen }) => {
  const { promedio, total, distribucion } = resumen

  return (
    <section className={styles.resumen} aria-label="Resumen de valoraciones">
      <div className={styles.promedio}>
        <strong>{promedio.toFixed(1)}</strong>
        <div className={styles.estrellas} aria-label={`${promedio} de 5 estrellas`}>
          {'★'.repeat(Math.round(promedio))}
          {'☆'.repeat(5 - Math.round(promedio))}
        </div>
        <span>{total} valoraciones</span>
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
