import { useMemo } from 'react'
import EstadoVista from '@/features/comunidad/components/EstadoVista'
import RejillaRecetas from '@/features/comunidad/components/RejillaRecetas'
import { useRankingRecetas } from '@/features/comunidad/hooks/useRankingRecetas'

function RankingRecetas() {
  const { ranking, cargando, error } = useRankingRecetas()

  const recetas = useMemo(() => ranking.map(({ receta }) => receta), [ranking])
  const resumenes = useMemo(
    () => Object.fromEntries(ranking.map(({ receta, resumen }) => [receta.id, resumen])),
    [ranking],
  )

  if (cargando) return <EstadoVista tipo="cargando" mensaje="Cargando valoraciones…" />
  if (error) return <EstadoVista tipo="error" mensaje={error} />

  return <RejillaRecetas recetas={recetas} resumenes={resumenes} etiqueta="Recetas mejor valoradas" conPuesto />
}

export default RankingRecetas
