import { useCallback, useEffect, useState } from 'react'
import { comunidadService } from '@/features/comunidad/services/comunidadService'

export function useColecciones() {
  const [colecciones, setColecciones] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [version, setVersion] = useState(0)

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

  const recargar = useCallback(() => setVersion((actual) => actual + 1), [])
  const vacio = !cargando && !error && colecciones.length === 0

  return { colecciones, cargando, error, vacio, recargar }
}
