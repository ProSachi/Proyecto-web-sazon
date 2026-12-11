import { useId } from 'react'
import { RECETAS_COMUNIDAD } from '@/features/comunidad/services/comunidad'
import styles from './FiltrosComentarios.module.css'

function FiltrosComentarios({ filtros, onCambiar, total, conFoto }) {
  const idSelect = useId()

  return (
    <div className={styles['comunidad-filtros']} role="search" aria-label="Filtrar comentarios">
      <div className={styles.campo}>
        <label htmlFor={idSelect} className={styles.etiqueta}>
          Filtrando por receta
        </label>
        <select
          id={idSelect}
          className={styles.select}
          value={filtros.idReceta}
          onChange={(evento) => onCambiar('idReceta', evento.target.value)}
        >
          <option value="">Todas las recetas</option>
          {RECETAS_COMUNIDAD.map((receta) => (
            <option key={receta.id} value={receta.id}>
              {receta.nombre}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.chips} role="group" aria-label="Tipo de comentario">
        <button
          type="button"
          className={styles.chip}
          aria-pressed={!filtros.soloConFoto}
          onClick={() => onCambiar('soloConFoto', false)}
        >
          Recientes ({total})
        </button>
        <button
          type="button"
          className={styles.chip}
          aria-pressed={filtros.soloConFoto}
          onClick={() => onCambiar('soloConFoto', true)}
        >
          Con foto ({conFoto})
        </button>
      </div>
    </div>
  )
}

export default FiltrosComentarios
