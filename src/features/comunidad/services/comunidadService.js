import axiosClient from '@/core/api/axiosClient'

function convertirArchivoADataUrl(archivo) {
  return new Promise((resolve, reject) => {
    const lector = new FileReader()
    lector.onload = () => {
      if (typeof lector.result === 'string') {
        resolve(lector.result)
      } else {
        reject(new Error('No se pudo leer la imagen adjunta.'))
      }
    }
    lector.onerror = () => {
      reject(lector.error ?? new Error('No se pudo leer la imagen adjunta.'))
    }
    lector.readAsDataURL(archivo)
  })
}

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
      const payload = { ...datos }
      if (typeof File !== 'undefined' && payload.imagen instanceof File) {
        payload.imagen = await convertirArchivoADataUrl(payload.imagen)
      }
      const response = await axiosClient.post('/comunidad', payload)
      return response.data
    } catch (error) {
      console.error('Error creando comentario en comunidad', error)
      throw error
    }
  },
}
