import axiosClient from '@/core/api/axiosClient'

export const comunidadService = {
  async getPublicaciones(params = {}) {
    try {
      const response = await axiosClient.get('/comunidad', { params })
      return response.data
    } catch (error) {
      console.error('Error consultando comunidad', error)
      throw error
    }
  },

  async crearComentario(datos) {
    try {
      const response = await axiosClient.post('/comunidad', datos)
      return response.data
    } catch (error) {
      console.error('Error creando comentario en comunidad', error)
      throw error
    }
  },
}
