import { useCallback, useEffect, useMemo, useState } from 'react'
import { useMontado } from '@/features/comunidad/hooks/useMontado'
import { buscarReceta } from '@/features/comunidad/services/comunidad'
import { comunidadService, nombreDeUsuario } from '@/features/comunidad/services/comunidadService'

const enriquecer = (reporte) => ({
  ...reporte,
  nombreReceta: buscarReceta(reporte.idReceta)?.nombre ?? '—',
  nombreUsuario: nombreDeUsuario(reporte.idUsuario),
})

export function useReportes() {
  const [reportes, setReportes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [actualizando, setActualizando] = useState(null)

  useEffect(() => {
    let activo = true

    comunidadService
      .listarReportes()
      .then((lista) => {
        if (activo) setReportes(lista)
      })
      .catch(() => {
        if (activo) setError('No pudimos cargar los reportes.')
      })
      .finally(() => {
        if (activo) setCargando(false)
      })

    return () => {
      activo = false
    }
  }, [])

  const cambiarEstado = useCallback(async (idReporte, estado) => {
    setActualizando(idReporte)
    try {
      const actualizado = await comunidadService.actualizarEstadoReporte(idReporte, estado)
      setReportes((actuales) => actuales.map((reporte) => (reporte.id === actualizado.id ? actualizado : reporte)))
    } catch {
      setError('No pudimos actualizar el reporte.')
    } finally {
      setActualizando(null)
    }
  }, [])

  const ordenados = useMemo(
    () => [...reportes].sort((a, b) => String(b.fecha).localeCompare(String(a.fecha))).map(enriquecer),
    [reportes],
  )

  const contar = useCallback((estado) => reportes.filter((reporte) => reporte.estado === estado).length, [reportes])

  return {
    reportes: ordenados,
    cargando,
    error,
    vacio: !cargando && !error && reportes.length === 0,
    actualizando,
    cambiarEstado,
    contar,
  }
}

export function useEnviarReporte() {
  const montado = useMontado()
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState('')

  const enviar = useCallback(
    async (datos) => {
      setEnviando(true)
      setError('')
      try {
        return await comunidadService.enviarReporte(datos)
      } catch (err) {
        if (montado.current) setError(err?.message || 'No pudimos enviar el reporte. Intenta de nuevo.')
        return null
      } finally {
        if (montado.current) setEnviando(false)
      }
    },
    [montado],
  )

  return { enviar, enviando, error }
}
