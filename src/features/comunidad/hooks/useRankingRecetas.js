import { useEffect, useState } from 'react'
import { RECETAS_COMUNIDAD } from '@/features/comunidad/services/comunidad'
import { comunidadService } from '@/features/comunidad/services/comunidadService'
import { ordenarRanking } from '@/features/comunidad/utils/ordenarRanking'

export function useRankingRecetas(recetas = RECETAS_COMUNIDAD) {
  const [ranking, setRanking] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let activo = true

    Promise.all(
      recetas.map(async (receta) => ({
        receta,
        resumen: await comunidadService.obtenerPromedioReceta(receta.id),
      })),
    )
      .then((lista) => {
        if (activo) setRanking(ordenarRanking(lista))
      })
      .catch(() => {
        if (activo) setError('No pudimos cargar las valoraciones de las recetas.')
      })
      .finally(() => {
        if (activo) setCargando(false)
      })

    return () => {
      activo = false
    }
  }, [recetas])

  return { ranking, cargando, error }
}
