import { useMemo } from 'react'
import { VALORACIONES_COMUNIDAD } from '../services/comunidad'
import { formatearResumen } from '../utils/formatearResumen'

export const usePromedioReceta = (idReceta) =>
  useMemo(() => {
    const valoraciones = VALORACIONES_COMUNIDAD.filter(
      (valoracion) => valoracion.idReceta === Number(idReceta),
    )

    return formatearResumen(valoraciones)
  }, [idReceta])
