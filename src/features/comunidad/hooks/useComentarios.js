import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '@/core/context/useAuth'
import { comunidadService } from '@/features/comunidad/services/comunidadService'

export function useComentarios(idReceta) {
  const { user } = useAuth()
  const [comentarios, setComentarios] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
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

  const agregarComentario = useCallback(
    async (datos) => {
      setIsSubmitting(true)
      try {
        const creado = await comunidadService.crearComentario({
          ...datos,
          idReceta,
          autor: user?.name ?? 'Usuario de la comunidad',
        })
        setComentarios((actuales) => [creado, ...actuales])
        return creado
      } finally {
        setIsSubmitting(false)
      }
    },
    [idReceta, user?.name],
  )

  const eliminarComentario = useCallback(async (idComentario) => {
    await comunidadService.eliminarComentario(idComentario)
    setComentarios((actuales) => actuales.filter((comentario) => comentario.id !== idComentario))
  }, [])

  const idUsuarioActual = user ? String(user.id ?? user.name) : null

  const empty = !isLoading && !error && comentarios.length === 0

  return { comentarios, isLoading, isSubmitting, error, empty, agregarComentario, eliminarComentario, idUsuarioActual }
}
