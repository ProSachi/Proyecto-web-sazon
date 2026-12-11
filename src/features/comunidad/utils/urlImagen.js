const HOST_MINIATURAS = 'themealdb.com'

export const urlImagen = (src, tamano = 'completa') => {
  if (!src) return ''
  if (tamano === 'miniatura' && src.includes(HOST_MINIATURAS)) return `${src}/medium`
  return src
}
