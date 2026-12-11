export const contarColumnas = (plantilla = '') =>
  plantilla.split(' ').filter((pista) => pista && pista !== 'none').length || 1

export const contarHuecos = (total, columnas) => {
  if (total <= 0 || columnas <= 1) return 0
  return (columnas - (total % columnas)) % columnas
}
