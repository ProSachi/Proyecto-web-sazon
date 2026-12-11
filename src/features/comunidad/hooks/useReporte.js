import { useCallback, useEffect, useState } from 'react'
import { comunidadService } from '../services/comunidadService'

function useReporte() {
  const [reportes, setReportes] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorCarga, setErrorCarga] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    let isMounted = true

    async function cargarReportes() {
      try {
        const datos = await comunidadService.getReportes()
        if (isMounted) {
          setReportes(datos)
        }
      } catch {
        if (isMounted) {
          setErrorCarga('No fue posible cargar los reportes de demostración.')
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    cargarReportes()

    return () => {
      isMounted = false
    }
  }, [])

  const enviarReporte = useCallback(async (reporte) => {
    setIsSubmitting(true)

    try {
      const reporteCreado = await comunidadService.enviarReporte(reporte)
      setReportes((reportesActuales) => [reporteCreado, ...reportesActuales])
      return reporteCreado
    } finally {
      setIsSubmitting(false)
    }
  }, [])

  return { reportes, isLoading, errorCarga, enviarReporte, isSubmitting }
}

export default useReporte
