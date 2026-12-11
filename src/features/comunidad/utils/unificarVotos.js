const claveVoto = (registro) =>
  `${Number(registro.idReceta ?? registro.id_receta)}-${String(registro.idUsuario ?? registro.id_usuario)}`

export const unificarVotos = (registros = []) => [
  ...registros.reduce((votos, registro) => votos.set(claveVoto(registro), registro), new Map()).values(),
]
