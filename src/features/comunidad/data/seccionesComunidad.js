import { IconoChat, IconoCorazon, IconoEstrella } from '@/features/comunidad/components/Iconos'

export const RUTA_COMUNIDAD = '/comunidad'

export const SECCIONES_COMUNIDAD = [
  {
    ruta: 'favoritos',
    etiqueta: 'Favoritos',
    icono: IconoCorazon,
    subsecciones: [
      { ruta: '', etiqueta: 'Recetas' },
      { ruta: 'perfil', etiqueta: 'Mi perfil', contador: 'favoritos' },
    ],
  },
  { ruta: 'calificaciones', etiqueta: 'Calificaciones', icono: IconoEstrella },
  { ruta: 'comentarios', etiqueta: 'Comentarios', icono: IconoChat },
]

export const rutaSeccion = (seccion, subruta = '') =>
  [RUTA_COMUNIDAD, seccion.ruta, subruta].filter(Boolean).join('/')

export const buscarSeccionPorRuta = (pathname) => {
  const [idSeccion] = pathname.slice(RUTA_COMUNIDAD.length).split('/').filter(Boolean)
  return SECCIONES_COMUNIDAD.find((seccion) => seccion.ruta === idSeccion)
}
