import { useCallback, useRef } from 'react'

const INCLINACION_MAXIMA_GRADOS = 7
const PROPIEDADES = ['--rot-x', '--rot-y', '--brillo-x', '--brillo-y']

const prefiereMenosMovimiento = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export function useInclinacion3D(maximo = INCLINACION_MAXIMA_GRADOS) {
  const ref = useRef(null)

  const onPointerMove = useCallback(
    (evento) => {
      const elemento = ref.current
      if (!elemento || evento.pointerType !== 'mouse' || prefiereMenosMovimiento()) return

      const { left, top, width, height } = elemento.getBoundingClientRect()
      const x = (evento.clientX - left) / width
      const y = (evento.clientY - top) / height

      elemento.style.setProperty('--rot-x', `${((0.5 - y) * maximo * 2).toFixed(2)}deg`)
      elemento.style.setProperty('--rot-y', `${((x - 0.5) * maximo * 2).toFixed(2)}deg`)
      elemento.style.setProperty('--brillo-x', `${(x * 100).toFixed(1)}%`)
      elemento.style.setProperty('--brillo-y', `${(y * 100).toFixed(1)}%`)
      elemento.dataset.inclinado = 'true'
    },
    [maximo],
  )

  const onPointerLeave = useCallback(() => {
    const elemento = ref.current
    if (!elemento) return
    PROPIEDADES.forEach((propiedad) => elemento.style.removeProperty(propiedad))
    delete elemento.dataset.inclinado
  }, [])

  return { ref, onPointerMove, onPointerLeave }
}
