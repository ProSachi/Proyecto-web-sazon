import { useMemo, useState } from 'react'
import { filtrarComentarios } from '@/features/comunidad/utils/filtrarComentarios'

const FILTROS_INICIALES = { idReceta: '', soloConFoto: false }

export function useFiltroComentarios(comentarios) {
  const [filtros, setFiltros] = useState(FILTROS_INICIALES)

  const cambiarFiltro = (nombre, valor) => setFiltros((actuales) => ({ ...actuales, [nombre]: valor }))

  const deLaReceta = useMemo(
    () => filtrarComentarios(comentarios, { idReceta: filtros.idReceta }),
    [comentarios, filtros.idReceta],
  )
  const conFoto = useMemo(() => filtrarComentarios(deLaReceta, { soloConFoto: true }), [deLaReceta])

  return {
    filtros,
    cambiarFiltro,
    visibles: filtros.soloConFoto ? conFoto : deLaReceta,
    total: deLaReceta.length,
    conFoto: conFoto.length,
  }
}
