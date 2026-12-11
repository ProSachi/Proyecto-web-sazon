const MINUTO = 60 * 1000
const HORA = 60 * MINUTO
const DIA = 24 * HORA

export const formatearFecha = (fecha, ahora = Date.now()) => {
  if (!fecha) return 'Fecha no disponible'
  const instante = new Date(fecha)
  if (Number.isNaN(instante.getTime())) return String(fecha)

  const diferencia = ahora - instante.getTime()
  if (diferencia < MINUTO) return 'Hace un momento'
  if (diferencia < HORA) return `Hace ${Math.floor(diferencia / MINUTO)} min`
  if (diferencia < DIA) return `Hace ${Math.floor(diferencia / HORA)} h`
  if (diferencia < 7 * DIA) return `Hace ${Math.floor(diferencia / DIA)} d`
  return instante.toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' })
}

export const fechaIso = (fecha) => {
  const instante = fecha ? new Date(fecha) : null
  return instante && !Number.isNaN(instante.getTime()) ? instante.toISOString() : undefined
}
