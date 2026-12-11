const minutosDe = (tiempo = '') => Number.parseInt(tiempo, 10) || 0

export const resumirFavoritos = (lista = [], limiteRapidas = 30) => {
  const valoradas = lista.filter(({ resumen }) => resumen?.total > 0)
  const promedio = valoradas.length
    ? valoradas.reduce((suma, { resumen }) => suma + resumen.promedio, 0) / valoradas.length
    : 0

  return {
    guardadas: lista.length,
    rapidas: lista.filter(({ receta }) => minutosDe(receta.tiempo) <= limiteRapidas).length,
    promedio: Number(promedio.toFixed(1)),
  }
}
