import { useEffect, useState } from 'react'
import { contarColumnas, contarHuecos } from '@/features/comunidad/utils/contarHuecos'

export function useHuecosRejilla(total) {
  const [rejilla, setRejilla] = useState(null)
  const [columnas, setColumnas] = useState(1)

  useEffect(() => {
    if (!rejilla || typeof ResizeObserver === 'undefined') return undefined
    const medir = () => setColumnas(contarColumnas(getComputedStyle(rejilla).gridTemplateColumns))
    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(rejilla)
    return () => observador.disconnect()
  }, [rejilla])

  return { ref: setRejilla, huecos: contarHuecos(total, columnas) }
}
