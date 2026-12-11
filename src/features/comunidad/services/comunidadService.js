import axiosClient from '@/core/api/axiosClient'
import { crearReporteMock, listarReportesMock } from '../mocks/reportesMock'

export const comunidadService = {
  async enviarReporte(reporte) {
    try {
      return await crearReporteMock(reporte)
    } catch (error) {
      console.error('Error enviando reporte de comunidad', error)
      throw error
    }
  },

  async getReportes(params = {}) {
    try {
      return await listarReportesMock(params)
    } catch (error) {
      console.error('Error consultando reportes de comunidad', error)
      throw error
    }
  },

  async getPublicaciones(params = {}) {
    try {
      const response = await axiosClient.get('/comunidad', { params })
      return response.data
    } catch (error) {
      console.error('Error consultando comunidad', error)
      throw error
    }
  },
}
