import styles from './ResumenFavoritos.module.css'

function ResumenFavoritos({ guardadas, rapidas, promedio }) {
  const datos = [
    { valor: guardadas, etiqueta: guardadas === 1 ? 'Guardada' : 'Guardadas' },
    { valor: rapidas, etiqueta: '≤ 30 minutos' },
    { valor: promedio ? promedio.toFixed(1) : '—', etiqueta: 'Rating prom.' },
  ]

  return (
    <dl className={styles['comunidad-resumen-favoritos']}>
      {datos.map(({ valor, etiqueta }) => (
        <div key={etiqueta} className={styles.dato}>
          <dt className={styles.etiqueta}>{etiqueta}</dt>
          <dd className={styles.valor}>{valor}</dd>
        </div>
      ))}
    </dl>
  )
}

export default ResumenFavoritos
