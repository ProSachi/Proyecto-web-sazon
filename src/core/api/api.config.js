// Única fuente de configuración de la API (HU 5.5.3).
export const API_BASE_URL = import.meta.env.VITE_API_URL || ''

// Latencia del servicio simulado, en milisegundos.
export const SIMULATED_LATENCY_MS = 300

export const API_ENDPOINTS = {
  planificacion: '/planificacion',
  listaMercado: '/planificacion/lista-mercado',
}