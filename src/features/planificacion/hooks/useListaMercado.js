import { useEffect, useState } from 'react'
import { planServicio } from '@/features/planificacion/services/planServicio'

// Función pura e inmutable: cambia solo el ítem indicado.
const conEstado = (items, idItem, comprado) =>
  items.map((item) => (item.id === idItem ? { ...item, comprado } : item))

export function useListaMercado() {
  const [items, setItems] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  // Carga inicial desde el servicio. La bandera "activo" evita actualizar
  // el estado si el componente se desmontó (y el doble efecto de StrictMode).
  useEffect(() => {
    let activo = true

    const cargarLista = async () => {
      try {
        const datos = await planServicio.obtenerListaMercado()
        if (activo) setItems(datos)
      } catch (err) {
        if (activo) setError(err.message || 'No se pudo cargar la lista de mercado.')
      } finally {
        if (activo) setCargando(false)
      }
    }

    cargarLista()
    return () => {
      activo = false
    }
  }, [])

  const cambiarEstadoItem = async (idItem, comprado) => {
    setError(null)
    // Actualización optimista: la interfaz responde de inmediato.
    setItems((actuales) => conEstado(actuales, idItem, comprado))

    try {
      await planServicio.marcarItemComprado(idItem, comprado)
    } catch (err) {
      // Si el servicio falla, se revierte el ítem a su valor anterior.
      setItems((actuales) => conEstado(actuales, idItem, !comprado))
      setError(err.message || 'No se pudo actualizar el ítem. Inténtalo de nuevo.')
    }
  }

  return { items, cargando, error, cambiarEstadoItem }
}