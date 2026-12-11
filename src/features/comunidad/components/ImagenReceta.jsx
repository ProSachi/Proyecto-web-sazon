import { useState } from 'react'
import { urlImagen } from '@/features/comunidad/utils/urlImagen'
import styles from './ImagenReceta.module.css'

function ImagenReceta({ src, alt, tamano = 'miniatura', className = '' }) {
  const [fallo, setFallo] = useState(false)
  const clases = `${styles['comunidad-imagen']} ${className}`

  if (!src || fallo) {
    return (
      <div className={`${clases} ${styles.respaldo}`} role="img" aria-label={alt}>
        <span aria-hidden="true">{alt?.charAt(0) ?? '·'}</span>
      </div>
    )
  }

  return (
    <img
      className={clases}
      src={urlImagen(src, tamano)}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFallo(true)}
    />
  )
}

export default ImagenReceta
