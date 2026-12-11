import { useState } from 'react'
import { srcSetImagen, urlImagen } from '@/features/comunidad/utils/urlImagen'
import styles from './ImagenReceta.module.css'

const TAMANOS_POR_DEFECTO = '(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 100vw'

function ImagenReceta({ src, alt, tamano = 'miniatura', sizes = TAMANOS_POR_DEFECTO, className = '' }) {
  const [fallo, setFallo] = useState(false)
  const clases = `${styles['comunidad-imagen']} ${className}`
  const srcSet = srcSetImagen(src)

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
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFallo(true)}
    />
  )
}

export default ImagenReceta
