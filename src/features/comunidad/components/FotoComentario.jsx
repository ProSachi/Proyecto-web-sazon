import { useState } from 'react'
import { IconoCamara } from '@/features/comunidad/components/Iconos'
import { urlImagen } from '@/features/comunidad/utils/urlImagen'
import styles from './FotoComentario.module.css'

function FotoComentario({ foto, autor, receta }) {
  const [fallo, setFallo] = useState(false)
  const esDelAutor = Boolean(foto)
  const src = esDelAutor ? foto : urlImagen(receta?.imagen, 'miniatura')
  const alt = esDelAutor ? `Plato de ${autor}` : `Foto de referencia de ${receta?.nombre ?? 'la receta'}`

  if (!src || fallo) {
    return (
      <figure className={`${styles['comunidad-foto-comentario']} ${styles.respaldo}`}>
        <IconoCamara tamano={28} />
        <figcaption className={styles.textoRespaldo}>Sin foto del plato</figcaption>
      </figure>
    )
  }

  return (
    <figure className={styles['comunidad-foto-comentario']} data-origen={esDelAutor ? 'autor' : 'receta'}>
      <img className={styles.fondo} src={src} alt="" aria-hidden="true" loading="lazy" />
      <img className={styles.imagen} src={src} alt={alt} loading="lazy" onError={() => setFallo(true)} />
      {!esDelAutor && (
        <figcaption className={styles.etiqueta}>
          <IconoCamara tamano={12} />
          Sin foto del autor · imagen de la receta
        </figcaption>
      )}
    </figure>
  )
}

export default FotoComentario
