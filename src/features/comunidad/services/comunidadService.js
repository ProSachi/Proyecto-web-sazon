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

  async listarComentarios(idReceta) {
    try {
      const config =
        idReceta !== undefined && idReceta !== null && idReceta !== ''
          ? { params: { idReceta } }
          : undefined
      const response = await axiosClient.get('/comunidad', config)
      return response.data
    } catch (error) {
      console.error('Error consultando comentarios de la comunidad', error)
      throw error
    }
  },
}
