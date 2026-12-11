import { useCallback, useEffect, useState } from 'react'
import { useMontado } from '@/features/comunidad/hooks/useMontado'
import { comunidadService } from '@/features/comunidad/services/comunidadService'
import { buscarReceta } from '@/features/comunidad/services/comunidad'

export function useColecciones() {
  const montado = useMontado()
  const [colecciones, setColecciones] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [version, setVersion] = useState(0)
  const [aviso, setAviso] = useState('')
  const [errorAccion, setErrorAccion] = useState('')

  useEffect(() => {
    let activo = true

    comunidadService
      .listarColecciones()
      .then((lista) => {
        if (activo) setColecciones(Array.isArray(lista) ? lista : [])
      })
      .catch(() => {
        if (activo) setError('No pudimos cargar tus colecciones.')
      })
      .finally(() => {
        if (activo) setCargando(false)
      })

    return () => {
      activo = false
    }
  }, [version])

  const ejecutar = useCallback(
    async (accion, alTerminar) => {
      setAviso('')
      setErrorAccion('')
      try {
        const resultado = await accion()
        if (montado.current) alTerminar(resultado)
        return true
      } catch (err) {
        if (montado.current) setErrorAccion(err?.message || 'No pudimos actualizar la colección.')
        return false
      }
    },
    [montado],
  )

  const eliminarColeccion = useCallback(
    (coleccion) =>
      ejecutar(
        () => comunidadService.eliminarColeccion(coleccion.id),
        () => {
          setColecciones((actuales) => actuales.filter((actual) => actual.id !== coleccion.id))
          setAviso(`Eliminaste la colección «${coleccion.nombre}».`)
        },
      ),
    [ejecutar],
  )

  const quitarReceta = useCallback(
    (coleccion, idReceta) =>
      ejecutar(
        () => comunidadService.quitarRecetaDeColeccion(idReceta, coleccion.id),
        (actualizada) => {
          setColecciones((actuales) =>
            actuales.map((actual) => (actual.id === actualizada.id ? actualizada : actual)),
          )
          const nombre = buscarReceta(idReceta)?.nombre ?? 'la receta'
          setAviso(`Quitaste «${nombre}» de «${coleccion.nombre}».`)
        },
      ),
    [ejecutar],
  )

  const recargar = useCallback(() => setVersion((actual) => actual + 1), [])
  const vacio = !cargando && !error && colecciones.length === 0

  return { colecciones, cargando, error, vacio, recargar, aviso, errorAccion, eliminarColeccion, quitarReceta }
}
