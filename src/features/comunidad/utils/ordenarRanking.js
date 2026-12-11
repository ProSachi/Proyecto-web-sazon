export const VOTOS_MINIMOS = 5

export const mediaGlobal = (lista = []) => {
  const { suma, total } = lista.reduce(
    (acumulado, { resumen }) => ({
      suma: acumulado.suma + resumen.promedio * resumen.total,
      total: acumulado.total + resumen.total,
    }),
    { suma: 0, total: 0 },
  )
  return total > 0 ? suma / total : 0
}

export const puntajePonderado = ({ promedio, total }, media, minimo = VOTOS_MINIMOS) =>
  (promedio * total + media * minimo) / (total + minimo)

export const ordenarRanking = (lista = [], minimo = VOTOS_MINIMOS) => {
  const media = mediaGlobal(lista)
  return lista
    .map((item) => ({ ...item, puntaje: puntajePonderado(item.resumen, media, minimo) }))
    .sort((a, b) => b.puntaje - a.puntaje || b.resumen.total - a.resumen.total)
}
