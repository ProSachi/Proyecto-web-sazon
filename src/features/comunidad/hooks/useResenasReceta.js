import { useCallback } from 'react'
import { useComentarios } from '@/features/comunidad/hooks/useComentarios'
import { usePromedioReceta } from '@/features/comunidad/hooks/usePromedioReceta'

export function useResenasReceta(idReceta) {
  const comentarios = useComentarios(idReceta)
  const { resumen, cargando, error, recargar } = usePromedioReceta(idReceta)
  const { agregarComentario, eliminarComentario } = comentarios

  const publicarResena = useCallback(
    async (datos) => {
      const creado = await agregarComentario(datos)
      await recargar()
      return creado
    },
    [agregarComentario, recargar],
  )

  const eliminarResena = useCallback(
    async (idComentario) => {
      await eliminarComentario(idComentario)
      await recargar()
    },
    [eliminarComentario, recargar],
  )

  return {
    ...comentarios,
    resumen,
    cargandoResumen: cargando,
    errorResumen: error,
    publicarResena,
    eliminarResena,
  }
}
