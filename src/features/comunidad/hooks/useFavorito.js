import { useCallback, useState } from 'react'
import { useFavoritos } from '@/features/comunidad/hooks/useFavoritos'
import { useMontado } from '@/features/comunidad/hooks/useMontado'
import { comunidadService } from '@/features/comunidad/services/comunidadService'

const MENSAJE_ERROR = 'No pudimos guardar el cambio. Revisa tu conexión o vuelve a iniciar sesión.'

export function useFavorito(idReceta) {
  const { esFavorito, marcar } = useFavoritos()
  const montado = useMontado()
  const [pendiente, setPendiente] = useState(false)
  const [error, setError] = useState(null)

  const activo = esFavorito(idReceta)

  const alternar = useCallback(async () => {
    if (pendiente) return

    const anterior = activo
    marcar(idReceta, !anterior)
    setPendiente(true)
    setError(null)

    try {
      const { esFavorito: confirmado } = await comunidadService.alternarFavorito(idReceta)
      marcar(idReceta, confirmado)
    } catch {
      marcar(idReceta, anterior)
      if (montado.current) setError(MENSAJE_ERROR)
    } finally {
      if (montado.current) setPendiente(false)
    }
  }, [activo, idReceta, marcar, montado, pendiente])

  return { esFavorito: activo, alternar, pendiente, error }
}
