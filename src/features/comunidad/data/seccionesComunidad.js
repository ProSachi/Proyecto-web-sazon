import { IconoChat, IconoCorazon, IconoEstrella } from '@/features/comunidad/components/Iconos'

export const RUTA_COMUNIDAD = '/comunidad'

export const SECCIONES_COMUNIDAD = [
  { ruta: 'favoritos', etiqueta: 'Favoritos', icono: IconoCorazon, contador: 'favoritos' },
  { ruta: 'calificaciones', etiqueta: 'Calificaciones', icono: IconoEstrella },
  { ruta: 'comentarios', etiqueta: 'Comentarios', icono: IconoChat },
]

export const rutaSeccion = (seccion) => `${RUTA_COMUNIDAD}/${seccion.ruta}`
