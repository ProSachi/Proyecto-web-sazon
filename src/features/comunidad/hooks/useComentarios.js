import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '@/core/context/useAuth'
import { comunidadService } from '@/features/comunidad/services/comunidadService'

export function useComentarios() {
  const { user } = useAuth()
  const [comentarios, setComentarios] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    const cargarComentarios = async () => {
      try {
        const data = await comunidadService.getPublicaciones()
        if (isMounted) {
          const lista = Array.isArray(data)
            ? data
            : data?.comentarios ?? data?.publicaciones ?? []
          setComentarios(Array.isArray(lista) ? lista : [])
        }
      } catch {
        if (isMounted) {
          setError('No se pudieron cargar los comentarios de la comunidad.')
        }
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }

    cargarComentarios()
    return () => {
      isMounted = false
    }
  }, [])

  const agregarComentario = useCallback(async (datos) => {
    setIsSubmitting(true)

    try {
      const creado = await comunidadService.crearComentario(datos)
      const respuesta = creado && typeof creado === 'object' ? creado : {}
      const imagen =
        respuesta.imagenUrl ??
        respuesta.imagen ??
        datos.imagenUrl ??
        datos.imagen
      const nuevo = {
        ...datos,
        ...respuesta,
        texto: respuesta.texto ?? datos.texto,
        puntuacion: respuesta.puntuacion ?? datos.puntuacion,
        idReceta: respuesta.idReceta ?? datos.idReceta,
        idUsuario: respuesta.idUsuario ?? datos.idUsuario,
        autor:
          respuesta.autor ??
          respuesta.nombreUsuario ??
          user?.nombre ??
          user?.name ??
          'Usuario de la comunidad',
        fecha:
          respuesta.fecha ??
          respuesta.createdAt ??
          new Date().toISOString(),
        ...(imagen
          ? { imagenUrl: respuesta.imagenUrl ?? imagen }
          : {}),
      }

      setComentarios((prev) => [nuevo, ...prev])
      return nuevo
    } finally {
      setIsSubmitting(false)
    }
  }, [user])

  const empty = !isLoading && !error && comentarios.length === 0

  return {
    comentarios,
    isLoading,
    isSubmitting,
    error,
    empty,
    agregarComentario,
  }
}
