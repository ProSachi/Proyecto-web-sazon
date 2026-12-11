import axiosClient, { TOKEN_KEY, USER_KEY } from '@/core/api/axiosClient'
import {
  RESENAS_COMUNIDAD,
  USUARIOS_COMUNIDAD,
  VALORACIONES_COMUNIDAD,
} from '@/features/comunidad/services/comunidad'
import { formatearResumen } from '@/features/comunidad/utils/formatearResumen'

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

const nombreDeUsuario = (idUsuario) =>
  USUARIOS_COMUNIDAD.find((usuario) => usuario.id === idUsuario)?.nombre ?? 'Usuario'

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
      return creado
    }

    try {
      const response = await axiosClient.post('/comunidad', nuevo)
      return { ...nuevo, ...response.data }
    } catch (error) {
      console.error('Error creando comentario en comunidad', error)
      throw error
    }
  },
}

const calificacionesLocales = []

const zonaCalificaciones = {
  async obtenerPromedioReceta(idReceta) {
    const idNum = Number(idReceta)

    if (usaModoLocal()) {
      await esperar(LATENCIA_LOCAL_MS)
      const registros = [...VALORACIONES_COMUNIDAD, ...calificacionesLocales].filter(
        (valoracion) => valoracion.idReceta === idNum,
      )
      return formatearResumen(registros)
    }

    try {
      const response = await axiosClient.get('/calificaciones', {
        params: { id_receta: idNum },
      })

      const registros = Array.isArray(response.data) ? response.data : []
      const filtrados = registros.filter(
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
      calificacionesLocales.push({ idReceta: Number(idReceta), idUsuario, calificacion: puntuacion })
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
}
