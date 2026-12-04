import { buscarRecetaDemo } from '@/features/comunidad/data/recetasDemo'
import { RUTA_COMUNIDAD, buscarSeccionPorRuta, rutaSeccion } from '@/features/comunidad/data/seccionesComunidad'

export function construirMiga(pathname) {
  const pasos = [{ ruta: RUTA_COMUNIDAD, etiqueta: 'Comunidad' }]
  const seccion = buscarSeccionPorRuta(pathname)
  if (!seccion) return pasos

  pasos.push({ ruta: rutaSeccion(seccion), etiqueta: seccion.etiqueta, esTabla: true })

  const [, ...resto] = pathname.slice(RUTA_COMUNIDAD.length).split('/').filter(Boolean)
  const [subruta, idDetalle] = resto

  if (subruta === 'recetas' && idDetalle) {
    pasos.push({
      ruta: rutaSeccion(seccion, `recetas/${idDetalle}`),
      etiqueta: buscarRecetaDemo(idDetalle)?.titulo ?? 'Receta no encontrada',
    })
    return pasos
  }

  const subseccion = seccion.subsecciones?.find((sub) => sub.ruta && sub.ruta === subruta)
  if (subseccion) pasos.push({ ruta: rutaSeccion(seccion, subseccion.ruta), etiqueta: subseccion.etiqueta })

  return pasos
}
