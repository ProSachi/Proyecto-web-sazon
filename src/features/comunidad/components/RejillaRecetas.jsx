import RellenoRejilla from '@/features/comunidad/components/RellenoRejilla'
import TarjetaReceta from '@/features/comunidad/components/TarjetaReceta'
import { useHuecosRejilla } from '@/features/comunidad/hooks/useHuecosRejilla'
import styles from './RejillaRecetas.module.css'

function RejillaRecetas({ recetas, etiqueta, resumenes, conPuesto = false, relleno }) {
  const { ref, huecos } = useHuecosRejilla(recetas.length)

  return (
    <ul ref={ref} className={styles.rejilla} aria-label={etiqueta}>
      {recetas.map((receta, indice) => (
        <li key={receta.id}>
          <TarjetaReceta
            receta={receta}
            resumen={resumenes?.[receta.id]}
            puesto={conPuesto ? indice + 1 : undefined}
          />
        </li>
      ))}
      {relleno && <RellenoRejilla huecos={huecos} {...relleno} />}
    </ul>
  )
}

export default RejillaRecetas
