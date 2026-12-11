import assert from 'node:assert/strict'
import test from 'node:test'
import { crearReporteMock, listarReportesMock } from './reportesMock.js'

test('carga datos iniciales, registra reportes y permite filtrarlos', async () => {
  const iniciales = await listarReportesMock()
  assert.ok(iniciales.length >= 2)

  const reporteCreado = await crearReporteMock({
    tipoContenido: 'comentario',
    motivo: 'spam',
    descripcion: 'Reporte para la prueba automatizada',
  })

  const reportes = await listarReportesMock()
  const comentarios = await listarReportesMock({ tipoContenido: 'comentario' })

  assert.equal(reportes.length, iniciales.length + 1)
  assert.equal(reportes[0].id, reporteCreado.id)
  assert.equal(comentarios[0].id, reporteCreado.id)
})

test('rechaza reportes incompletos sin agregarlos al mock', async () => {
  const iniciales = await listarReportesMock()

  await assert.rejects(
    crearReporteMock({
      tipoContenido: 'receta',
      motivo: ' ',
      descripcion: '',
    }),
    /Completa el tipo de contenido, el motivo y la descripción/,
  )

  const reportes = await listarReportesMock()
  assert.equal(reportes.length, iniciales.length)
})
