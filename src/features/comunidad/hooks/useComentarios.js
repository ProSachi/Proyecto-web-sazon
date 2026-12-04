import { useEffect, useState } from 'react'
import { comunidadService } from '@/features/comunidad/services/comunidadService'

export function useComentarios(idReceta) {
  const [comentarios, setComentarios] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isActive = true

    const cargarComentarios = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const data = await comunidadService.listarComentarios(idReceta)
        if (!Array.isArray(data)) {
          throw new Error('La respuesta de comentarios no tiene un formato válido.')
        }

        if (isActive) {
          setComentarios(data)
        }
      } catch {
        if (isActive) {
          setComentarios([])
          setError('No se pudieron cargar los comentarios. Intenta de nuevo.')
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    cargarComentarios()

    return () => {
      isActive = false
    }
  }, [idReceta])

  const empty = !isLoading && !error && comentarios.length === 0

  return { comentarios, isLoading, error, empty }
}
