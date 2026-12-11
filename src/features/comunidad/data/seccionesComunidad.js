import { IconoCarpeta, IconoChat, IconoCorazon, IconoEscudo, IconoEstrella } from '@/features/comunidad/components/Iconos'

export const RUTA_COMUNIDAD = '/comunidad'

export const SECCIONES_COMUNIDAD = [
  { ruta: 'valoraciones', etiqueta: 'Valoraciones', icono: IconoEstrella },
  { ruta: 'comentarios', etiqueta: 'Comentarios', icono: IconoChat },
  { ruta: 'colecciones', etiqueta: 'Mis colecciones', icono: IconoCarpeta },
  { ruta: 'favoritos', etiqueta: 'Mis favoritos', icono: IconoCorazon, contador: 'favoritos' },
  { ruta: 'moderacion', etiqueta: 'Moderación', icono: IconoEscudo },
]

export const SECCION_INICIAL = SECCIONES_COMUNIDAD[0].ruta

export const rutaSeccion = (seccion) => `${RUTA_COMUNIDAD}/${seccion.ruta}`
