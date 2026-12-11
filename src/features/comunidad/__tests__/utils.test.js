import { describe, expect, it } from 'vitest'
import { filtrarComentarios } from '@/features/comunidad/utils/filtrarComentarios'
import { formatearFecha } from '@/features/comunidad/utils/formatearFecha'
import { ordenarRanking } from '@/features/comunidad/utils/ordenarRanking'
import { resumirFavoritos } from '@/features/comunidad/utils/resumirFavoritos'
import { unificarVotos } from '@/features/comunidad/utils/unificarVotos'
import { contarColumnas, contarHuecos } from '@/features/comunidad/utils/contarHuecos'
import { srcSetImagen, urlImagen } from '@/features/comunidad/utils/urlImagen'

describe('utilidades puras de Comunidad', () => {
  it('unificarVotos deja un solo voto por usuario y receta, el más reciente', () => {
    const votos = unificarVotos([
      { idReceta: 1, idUsuario: 'ana', calificacion: 2 },
      { idReceta: 1, idUsuario: 'luis', calificacion: 4 },
      { idReceta: '1', idUsuario: 'ana', calificacion: 5 },
      { idReceta: 2, idUsuario: 'ana', calificacion: 3 },
    ])
    expect(votos).toHaveLength(3)
    expect(votos.find((voto) => voto.idUsuario === 'ana' && Number(voto.idReceta) === 1).calificacion).toBe(5)
  })

  it('ordenarRanking no premia a una receta con un solo voto perfecto', () => {
    const lista = [
      { receta: { id: 'a' }, resumen: { promedio: 5, total: 1 } },
      { receta: { id: 'b' }, resumen: { promedio: 4.7, total: 12 } },
      { receta: { id: 'c' }, resumen: { promedio: 3, total: 4 } },
    ]
    expect(ordenarRanking(lista).map(({ receta }) => receta.id)).toEqual(['b', 'a', 'c'])
    expect(lista[0].puntaje).toBeUndefined()
  })

  it('filtrarComentarios combina receta y foto sin mutar la lista', () => {
    const comentarios = [
      { id: 1, idReceta: 128, imagen: 'x.jpg' },
      { id: 2, idReceta: 128 },
      { id: 3, idReceta: 130, imagen: 'y.jpg' },
    ]
    expect(filtrarComentarios(comentarios, { idReceta: '128' }).map(({ id }) => id)).toEqual([1, 2])
    expect(filtrarComentarios(comentarios, { soloConFoto: true }).map(({ id }) => id)).toEqual([1, 3])
    expect(filtrarComentarios(comentarios, { idReceta: 130, soloConFoto: true })).toHaveLength(1)
    expect(comentarios).toHaveLength(3)
  })

  it('formatearFecha da tiempo relativo y respeta textos de la semilla', () => {
    const ahora = Date.parse('2026-12-10T12:00:00.000Z')
    expect(formatearFecha('2026-12-10T11:59:40.000Z', ahora)).toBe('Hace un momento')
    expect(formatearFecha('2026-12-10T09:00:00.000Z', ahora)).toBe('Hace 3 h')
    expect(formatearFecha('2026-12-08T12:00:00.000Z', ahora)).toBe('Hace 2 d')
    expect(formatearFecha('Ayer', ahora)).toBe('Ayer')
  })

  it('resumirFavoritos cuenta rápidas y promedia solo recetas valoradas', () => {
    const resumen = resumirFavoritos([
      { receta: { tiempo: '25 min' }, resumen: { promedio: 4.6, total: 7 } },
      { receta: { tiempo: '60 min' }, resumen: { promedio: 0, total: 0 } },
      { receta: { tiempo: '10 min' }, resumen: { promedio: 3.4, total: 2 } },
    ])
    expect(resumen).toEqual({ guardadas: 3, rapidas: 2, promedio: 4 })
  })

  it('urlImagen pide la miniatura solo a TheMealDB', () => {
    const src = 'https://www.themealdb.com/images/media/meals/abc.jpg'
    expect(urlImagen(src, 'miniatura')).toBe(`${src}/medium`)
    expect(urlImagen(src, 'completa')).toBe(src)
    expect(urlImagen('data:image/png;base64,AAA', 'miniatura')).toBe('data:image/png;base64,AAA')
  })

  it('contarHuecos calcula cuántas celdas quedan libres en la última fila', () => {
    expect(contarColumnas('315px 315px 315px 315px')).toBe(4)
    expect(contarColumnas('none')).toBe(1)
    expect(contarHuecos(6, 4)).toBe(2)
    expect(contarHuecos(6, 3)).toBe(0)
    expect(contarHuecos(5, 3)).toBe(1)
    expect(contarHuecos(3, 1)).toBe(0)
    expect(contarHuecos(0, 4)).toBe(0)
  })

  it('srcSetImagen ofrece los tres tamaños de TheMealDB y nada para otras fuentes', () => {
    const src = 'https://www.themealdb.com/images/media/meals/abc.jpg'
    expect(srcSetImagen(src)).toBe(`${src}/small 250w, ${src}/medium 350w, ${src}/large 700w`)
    expect(srcSetImagen('blob:foto')).toBeUndefined()
    expect(srcSetImagen('')).toBeUndefined()
  })
})
