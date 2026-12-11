import axiosClient, { TOKEN_KEY, USER_KEY } from '@/core/api/axiosClient'
import {
  COLECCIONES_COMUNIDAD,
  REPORTES_COMUNIDAD,
  RESENAS_COMUNIDAD,
  USUARIOS_COMUNIDAD,
  VALORACIONES_COMUNIDAD,
} from '@/features/comunidad/services/comunidad'
import { formatearResumen } from '@/features/comunidad/utils/formatearResumen'
import { unificarVotos } from '@/features/comunidad/utils/unificarVotos'

const RECURSO_FAVORITOS = '/favoritos'

const ID_USUARIO_DEMO = '1'

const LATENCIA_LOCAL_MS = import.meta.env.MODE === 'test' ? 0 : 350

const favoritosLocales = new Map()

const usaModoLocal = () => !import.meta.env.VITE_API_URL

const esperar = (ms) => new Promise((resolver) => setTimeout(resolver, ms))

function obtenerIdUsuarioActual() {
  try {
    const usuario = JSON.parse(localStorage.getItem(USER_KEY) ?? 'null')
    return usuario?.id ? String(usuario.id) : ID_USUARIO_DEMO
  } catch {
    return ID_USUARIO_DEMO
  }
}

const idUsuarioSesion = () => {
  try {
    const usuario = JSON.parse(localStorage.getItem(USER_KEY) ?? 'null')
    return String(usuario?.id ?? usuario?.name ?? ID_USUARIO_DEMO)
  } catch {
    return ID_USUARIO_DEMO
  }
}

function verificarConexionYSesion() {
  if (!navigator.onLine) throw new Error('Sin conexión a internet')
  if (!localStorage.getItem(TOKEN_KEY)) throw new Error('La sesión expiró')
}

const favoritosDe = (idUsuario) => {
  if (!favoritosLocales.has(idUsuario)) favoritosLocales.set(idUsuario, new Set())
  return favoritosLocales.get(idUsuario)
}

const zonaFavoritos = {
  async listarFavoritos() {
    const idUsuario = obtenerIdUsuarioActual()

    if (usaModoLocal()) {
      await esperar(LATENCIA_LOCAL_MS)
      return [...favoritosDe(idUsuario)]
    }

    try {
      const { data } = await axiosClient.get(RECURSO_FAVORITOS, { params: { idUsuario } })
      return data.map((registro) => String(registro.idReceta))
    } catch (error) {
      console.error('Error consultando favoritos', error)
      throw error
    }
  },

  async esFavorito(idReceta) {
    const idUsuario = obtenerIdUsuarioActual()

    if (usaModoLocal()) {
      return favoritosDe(idUsuario).has(String(idReceta))
    }

    try {
      const { data } = await axiosClient.get(RECURSO_FAVORITOS, {
        params: { idUsuario, idReceta: String(idReceta) },
      })
      return data.length > 0
    } catch (error) {
      console.error('Error consultando favorito', error)
      throw error
    }
  },

  async alternarFavorito(idReceta) {
    const idUsuario = obtenerIdUsuarioActual()
    const id = String(idReceta)

    if (usaModoLocal()) {
      await esperar(LATENCIA_LOCAL_MS)
      verificarConexionYSesion()
      const guardadas = favoritosDe(idUsuario)
      if (guardadas.has(id)) guardadas.delete(id)
      else guardadas.add(id)
      return { idReceta: id, esFavorito: guardadas.has(id) }
    }

    try {
      const { data: existentes } = await axiosClient.get(RECURSO_FAVORITOS, {
        params: { idUsuario, idReceta: id },
      })

      if (existentes.length > 0) {
        await axiosClient.delete(`${RECURSO_FAVORITOS}/${existentes[0].id}`)
        return { idReceta: id, esFavorito: false }
      }

      await axiosClient.post(RECURSO_FAVORITOS, { idUsuario, idReceta: id })
      return { idReceta: id, esFavorito: true }
    } catch (error) {
      console.error('Error alternando favorito', error)
      throw error
    }
  },
}

export function reiniciarFavoritosLocales() {
  favoritosLocales.clear()
}

export const nombreDeUsuario = (idUsuario) =>
  USUARIOS_COMUNIDAD.find((usuario) => String(usuario.id) === String(idUsuario))?.nombre ??
  (Number.isNaN(Number(idUsuario)) ? String(idUsuario) : 'Usuario')

const comentariosLocales = []

export function reiniciarComentariosLocales() {
  comentariosLocales.length = 0
}

const zonaComentarios = {
  async listarComentarios(idReceta) {
    const filtrarPorReceta = idReceta !== undefined && idReceta !== null && idReceta !== ''
    const esDeLaReceta = (registro) => !filtrarPorReceta || registro.idReceta === Number(idReceta)

    if (usaModoLocal()) {
      await esperar(LATENCIA_LOCAL_MS)
      const semilla = RESENAS_COMUNIDAD.filter(esDeLaReceta).map((resena) => ({
        id: resena.id,
        idReceta: resena.idReceta,
        autor: nombreDeUsuario(resena.idUsuario),
        comentario: resena.comentario,
        calificacion: resena.calificacion,
        fecha: resena.fecha,
        idUsuario: String(resena.idUsuario),
        ...(resena.imagen ? { imagen: resena.imagen } : {}),
      }))
      return [...comentariosLocales.filter(esDeLaReceta), ...semilla]
    }

    try {
      const config = filtrarPorReceta ? { params: { idReceta } } : undefined
      const response = await axiosClient.get('/comunidad', config)
      return response.data
    } catch (error) {
      console.error('Error consultando comentarios de la comunidad', error)
      throw error
    }
  },

  async crearComentario({ idReceta, idUsuario, autor, texto, puntuacion, imagen }) {
    const nuevo = {
      idReceta: Number(idReceta),
      idUsuario,
      autor,
      comentario: texto,
      calificacion: puntuacion,
      fecha: new Date().toISOString(),
      ...(imagen ? { imagen } : {}),
    }

    if (usaModoLocal()) {
      await esperar(LATENCIA_LOCAL_MS)
      verificarConexionYSesion()
      const creado = { id: `local-${Date.now()}-${comentariosLocales.length}`, ...nuevo }
      comentariosLocales.unshift(creado)
      registrarVotoLocal({ idReceta, idUsuario, calificacion: puntuacion, idComentario: creado.id })
      return creado
    }

    try {
      const response = await axiosClient.post('/comunidad', nuevo)
      await zonaCalificaciones.enviarCalificacion({ idReceta, idUsuario, puntuacion })
      return { ...nuevo, ...response.data }
    } catch (error) {
      console.error('Error creando comentario en comunidad', error)
      throw error
    }
  },

  async eliminarComentario(idComentario) {
    if (usaModoLocal()) {
      await esperar(LATENCIA_LOCAL_MS)
      verificarConexionYSesion()
      const indice = comentariosLocales.findIndex((comentario) => comentario.id === idComentario)
      if (indice === -1) throw new Error('Solo puedes eliminar los comentarios que publicaste.')
      if (comentariosLocales[indice].idUsuario !== idUsuarioSesion()) {
        throw new Error('Solo puedes eliminar los comentarios que publicaste.')
      }
      comentariosLocales.splice(indice, 1)
      quitarVotoLocal(idComentario)
      return idComentario
    }

    try {
      await axiosClient.delete(`/comunidad/${idComentario}`)
      return idComentario
    } catch (error) {
      console.error('Error eliminando comentario de la comunidad', error)
      throw error
    }
  },
}

const calificacionesLocales = []

function registrarVotoLocal({ idReceta, idUsuario, calificacion, idComentario }) {
  calificacionesLocales.push({
    idReceta: Number(idReceta),
    idUsuario: String(idUsuario),
    calificacion,
    ...(idComentario ? { idComentario } : {}),
  })
}

function quitarVotoLocal(idComentario) {
  const indice = calificacionesLocales.findIndex((voto) => voto.idComentario === idComentario)
  if (indice !== -1) calificacionesLocales.splice(indice, 1)
}

export function reiniciarCalificacionesLocales() {
  calificacionesLocales.length = 0
}

const zonaCalificaciones = {
  async obtenerPromedioReceta(idReceta) {
    const idNum = Number(idReceta)

    if (usaModoLocal()) {
      await esperar(LATENCIA_LOCAL_MS)
      const registros = unificarVotos([...VALORACIONES_COMUNIDAD, ...calificacionesLocales]).filter(
        (valoracion) => valoracion.idReceta === idNum,
      )
      return formatearResumen(registros)
    }

    try {
      const response = await axiosClient.get('/calificaciones', {
        params: { id_receta: idNum },
      })

      const registros = Array.isArray(response.data) ? response.data : []
      const filtrados = unificarVotos(registros).filter(
        (item) => Number(item.id_receta ?? item.idReceta) === idNum,
      )

      if (filtrados.length > 0) {
        return formatearResumen(filtrados)
      }
    } catch (error) {
      console.error('Error consultando calificaciones', error)
      throw error
    }

    return formatearResumen(VALORACIONES_COMUNIDAD.filter((valoracion) => valoracion.idReceta === idNum))
  },

  async enviarCalificacion({ idReceta, idUsuario, puntuacion }) {
    const registro = {
      puntuacion,
      fecha_calificacion: Math.floor(Date.now() / 1000),
      id_usuario: idUsuario,
      id_receta: Number(idReceta),
    }

    if (usaModoLocal()) {
      await esperar(LATENCIA_LOCAL_MS)
      verificarConexionYSesion()
      registrarVotoLocal({ idReceta, idUsuario, calificacion: puntuacion })
      return registro
    }

    try {
      const response = await axiosClient.post('/calificaciones', registro)
      return response.data
    } catch (error) {
      console.error('Error registrando calificación', error)
      throw error
    }
  },
}

let coleccionesLocales = structuredClone(COLECCIONES_COMUNIDAD)

export function reiniciarColeccionesLocales() {
  coleccionesLocales = structuredClone(COLECCIONES_COMUNIDAD)
}

const siguienteId = (lista) => lista.reduce((maximo, item) => Math.max(maximo, Number(item.id) || 0), 0) + 1

const conRecetaSinDuplicar = (recetas, idReceta) =>
  recetas.includes(Number(idReceta)) ? recetas : [...recetas, Number(idReceta)]

const sinReceta = (recetas, idReceta) => recetas.filter((id) => id !== Number(idReceta))

const coleccionPropia = (idColeccion) => {
  const coleccion = coleccionesLocales.find((actual) => actual.id === Number(idColeccion))
  if (!coleccion || coleccion.idUsuario !== idUsuarioSesion()) {
    throw new Error(`La colección ${idColeccion} no existe`)
  }
  return coleccion
}

const reemplazarColeccion = (actualizada) => {
  coleccionesLocales = coleccionesLocales.map((coleccion) =>
    coleccion.id === actualizada.id ? actualizada : coleccion,
  )
  return structuredClone(actualizada)
}

const zonaColecciones = {
  async listarColecciones() {
    const idUsuario = idUsuarioSesion()

    if (usaModoLocal()) {
      await esperar(LATENCIA_LOCAL_MS)
      return structuredClone(coleccionesLocales.filter((coleccion) => coleccion.idUsuario === idUsuario))
    }

    try {
      const { data } = await axiosClient.get('/colecciones', { params: { idUsuario } })
      return data
    } catch (error) {
      console.error('Error consultando colecciones', error)
      throw error
    }
  },

  async crearColeccion({ nombre, descripcion = '', privada = false }) {
    const nueva = { idUsuario: idUsuarioSesion(), nombre: nombre.trim(), descripcion, privada, recetas: [] }

    if (usaModoLocal()) {
      await esperar(LATENCIA_LOCAL_MS)
      verificarConexionYSesion()
      const creada = { ...nueva, id: siguienteId(coleccionesLocales) }
      coleccionesLocales = [...coleccionesLocales, creada]
      return structuredClone(creada)
    }

    try {
      const { data } = await axiosClient.post('/colecciones', nueva)
      return data
    } catch (error) {
      console.error('Error creando colección', error)
      throw error
    }
  },

  async agregarRecetaAColeccion(idReceta, idColeccion) {
    if (usaModoLocal()) {
      await esperar(LATENCIA_LOCAL_MS)
      verificarConexionYSesion()
      const actual = coleccionPropia(idColeccion)
      return reemplazarColeccion({ ...actual, recetas: conRecetaSinDuplicar(actual.recetas, idReceta) })
    }

    try {
      const { data: actual } = await axiosClient.get(`/colecciones/${idColeccion}`)
      const { data } = await axiosClient.put(`/colecciones/${idColeccion}`, {
        ...actual,
        recetas: conRecetaSinDuplicar(actual.recetas.map(Number), idReceta),
      })
      return data
    } catch (error) {
      console.error('Error agregando receta a la colección', error)
      throw error
    }
  },

  async quitarRecetaDeColeccion(idReceta, idColeccion) {
    if (usaModoLocal()) {
      await esperar(LATENCIA_LOCAL_MS)
      verificarConexionYSesion()
      const actual = coleccionPropia(idColeccion)
      return reemplazarColeccion({ ...actual, recetas: sinReceta(actual.recetas, idReceta) })
    }

    try {
      const { data: actual } = await axiosClient.get(`/colecciones/${idColeccion}`)
      const { data } = await axiosClient.put(`/colecciones/${idColeccion}`, {
        ...actual,
        recetas: sinReceta(actual.recetas.map(Number), idReceta),
      })
      return data
    } catch (error) {
      console.error('Error quitando receta de la colección', error)
      throw error
    }
  },

  async eliminarColeccion(idColeccion) {
    if (usaModoLocal()) {
      await esperar(LATENCIA_LOCAL_MS)
      verificarConexionYSesion()
      const actual = coleccionPropia(idColeccion)
      coleccionesLocales = coleccionesLocales.filter((coleccion) => coleccion.id !== actual.id)
      return actual.id
    }

    try {
      await axiosClient.delete(`/colecciones/${idColeccion}`)
      return Number(idColeccion)
    } catch (error) {
      console.error('Error eliminando colección', error)
      throw error
    }
  },
}

let reportesLocales = structuredClone(REPORTES_COMUNIDAD)

export function reiniciarReportesLocales() {
  reportesLocales = structuredClone(REPORTES_COMUNIDAD)
}

const zonaReportes = {
  async listarReportes() {
    if (usaModoLocal()) {
      await esperar(LATENCIA_LOCAL_MS)
      return structuredClone(reportesLocales)
    }

    try {
      const { data } = await axiosClient.get('/reportes')
      return data
    } catch (error) {
      console.error('Error consultando reportes', error)
      throw error
    }
  },

  async enviarReporte({ tipo, idContenido, idReceta, motivo, descripcion }) {
    if (!tipo?.trim() || !motivo?.trim() || !descripcion?.trim()) {
      throw new Error('Completa el tipo de contenido, el motivo y la descripción.')
    }

    const reporte = {
      tipo,
      idContenido,
      idReceta: Number(idReceta),
      idUsuario: idUsuarioSesion(),
      motivo,
      descripcion: descripcion.trim(),
      fecha: new Date().toISOString(),
      estado: 'pendiente',
    }

    if (usaModoLocal()) {
      await esperar(LATENCIA_LOCAL_MS)
      verificarConexionYSesion()
      const creado = { ...reporte, id: siguienteId(reportesLocales) }
      reportesLocales = [creado, ...reportesLocales]
      return structuredClone(creado)
    }

    try {
      const { data } = await axiosClient.post('/reportes', reporte)
      return data
    } catch (error) {
      console.error('Error enviando reporte', error)
      throw error
    }
  },

  async actualizarEstadoReporte(idReporte, estado) {
    if (usaModoLocal()) {
      await esperar(LATENCIA_LOCAL_MS)
      verificarConexionYSesion()
      const actual = reportesLocales.find((reporte) => reporte.id === Number(idReporte))
      if (!actual) throw new Error(`El reporte ${idReporte} no existe`)
      const actualizado = { ...actual, estado }
      reportesLocales = reportesLocales.map((reporte) => (reporte.id === actual.id ? actualizado : reporte))
      return structuredClone(actualizado)
    }

    try {
      const { data } = await axiosClient.patch(`/reportes/${idReporte}`, { estado })
      return data
    } catch (error) {
      console.error('Error actualizando reporte', error)
      throw error
    }
  },
}

export const comunidadService = {
  async getPublicaciones(params = {}) {
    try {
      const response = await axiosClient.get('/comunidad', { params })
      return response.data
    } catch (error) {
      console.error('Error consultando comunidad', error)
      throw error
    }
  },

  ...zonaFavoritos,
  ...zonaComentarios,
  ...zonaCalificaciones,
  ...zonaColecciones,
  ...zonaReportes,
}
