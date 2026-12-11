import { useCallback, useState } from 'react'
import { useMontado } from '@/features/comunidad/hooks/useMontado'
import { comunidadService } from '@/features/comunidad/services/comunidadService'

export function useAgregarAColeccion() {
  const montado = useMontado()
  const [enviando, setEnviando] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')

  const agregar = useCallback(
    async ({ idReceta, idColeccion, nombreNueva }) => {
      setEnviando(true)
      setMensaje('')
      setError('')

      try {
        const destino = nombreNueva?.trim()
          ? (await comunidadService.crearColeccion({ nombre: nombreNueva })).id
          : idColeccion
        const coleccion = await comunidadService.agregarRecetaAColeccion(idReceta, destino)
        if (montado.current) setMensaje(`Receta guardada en «${coleccion.nombre}».`)
        return coleccion
      } catch (err) {
        if (montado.current) setError(err?.message || 'No pudimos guardar la receta en la colección.')
        return null
      } finally {
        if (montado.current) setEnviando(false)
      }
    },
    [montado],
  )

  return { agregar, enviando, mensaje, error }
}
