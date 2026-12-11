const reportesIniciales = [
  {
    id: 'reporte-demo-1',
    tipoContenido: 'receta',
    motivo: 'informacion-inadecuada',
    descripcion: 'La receta no incluye una advertencia sobre alérgenos.',
    estado: 'pendiente de revisión',
    creadoEn: '2026-12-09T15:00:00.000Z',
  },
  {
    id: 'reporte-demo-2',
    tipoContenido: 'comentario',
    motivo: 'contenido-ofensivo',
    descripcion: 'El comentario contiene lenguaje inapropiado.',
    estado: 'pendiente de revisión',
    creadoEn: '2026-12-10T12:30:00.000Z',
  },
]

let reportes = [...reportesIniciales]
let siguienteId = reportesIniciales.length + 1

export async function listarReportesMock(params = {}) {
  return reportes
    .filter((reporte) => !params.tipoContenido || reporte.tipoContenido === params.tipoContenido)
    .filter((reporte) => !params.estado || reporte.estado === params.estado)
    .map((reporte) => ({ ...reporte }))
}

export async function crearReporteMock(datosReporte) {
  const tipoContenido = datosReporte.tipoContenido?.trim()
  const motivo = datosReporte.motivo?.trim()
  const descripcion = datosReporte.descripcion?.trim()

  if (!tipoContenido || !motivo || !descripcion) {
    throw new Error('Completa el tipo de contenido, el motivo y la descripción.')
  }

  const reporteCreado = {
    id: `reporte-demo-${siguienteId++}`,
    tipoContenido,
    motivo,
    descripcion,
    estado: 'pendiente de revisión',
    creadoEn: new Date().toISOString(),
  }

  reportes = [reporteCreado, ...reportes]
  return { ...reporteCreado }
}
