import TarjetaReceta from '@/features/comunidad/components/TarjetaReceta'
import styles from './RejillaRecetas.module.css'

function RejillaRecetas({ recetas, etiqueta, resumenes, conPuesto = false }) {
  return (
    <ul className={styles.rejilla} aria-label={etiqueta}>
      {recetas.map((receta, indice) => (
        <li key={receta.id}>
          <TarjetaReceta
            receta={receta}
            resumen={resumenes?.[receta.id]}
            puesto={conPuesto ? indice + 1 : undefined}
          />
        </li>
      ))}
    </ul>
  )
}

export default RejillaRecetas
