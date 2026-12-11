const HOST_MINIATURAS = 'themealdb.com'

const ANCHOS_THEMEALDB = [
  ['small', 250],
  ['medium', 350],
  ['large', 700],
]

const esDeTheMealDb = (src) => Boolean(src) && src.includes(HOST_MINIATURAS)

export const urlImagen = (src, tamano = 'completa') => {
  if (!src) return ''
  if (tamano === 'miniatura' && esDeTheMealDb(src)) return `${src}/medium`
  return src
}

export const srcSetImagen = (src) =>
  esDeTheMealDb(src) ? ANCHOS_THEMEALDB.map(([sufijo, ancho]) => `${src}/${sufijo} ${ancho}w`).join(', ') : undefined
