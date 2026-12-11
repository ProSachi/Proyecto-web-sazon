// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { TOKEN_KEY, USER_KEY } from '@/core/api/axiosClient'
import { comunidadService, reiniciarReportesLocales } from '@/features/comunidad/services/comunidadService'

beforeEach(() => {
  localStorage.setItem(TOKEN_KEY, 'demo-token')
  localStorage.setItem(USER_KEY, JSON.stringify({ name: 'Invitado Sazón', role: 'viewer' }))
  reiniciarReportesLocales()
})

afterEach(() => {
  localStorage.clear()
})

describe('HU 6.4 · G6-REP-F01 · servicio de reportes', () => {
  it('carga los reportes iniciales, registra uno nuevo primero y permite filtrarlo', async () => {
    const iniciales = await comunidadService.listarReportes()
    expect(iniciales.length).toBeGreaterThanOrEqual(4)

    const creado = await comunidadService.enviarReporte({
      tipo: 'comentario',
      idContenido: 2,
      idReceta: 128,
      motivo: 'Spam o publicidad',
      descripcion: 'Reporte para la prueba automatizada',
    })

    const reportes = await comunidadService.listarReportes()
    expect(reportes).toHaveLength(iniciales.length + 1)
    expect(reportes[0].id).toBe(creado.id)
    expect(creado.estado).toBe('pendiente')
    expect(reportes.filter((reporte) => reporte.tipo === 'comentario')[0].id).toBe(creado.id)
  })

  it('rechaza reportes incompletos sin agregarlos', async () => {
    const iniciales = await comunidadService.listarReportes()

    await expect(
      comunidadService.enviarReporte({ tipo: 'receta', idContenido: 128, idReceta: 128, motivo: ' ', descripcion: '' }),
    ).rejects.toThrow('Completa el tipo de contenido, el motivo y la descripción.')

    expect(await comunidadService.listarReportes()).toHaveLength(iniciales.length)
  })
})
