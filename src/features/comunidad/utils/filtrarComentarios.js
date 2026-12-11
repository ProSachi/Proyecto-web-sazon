export const filtrarComentarios = (comentarios = [], { idReceta = '', soloConFoto = false } = {}) =>
  comentarios.filter(
    (comentario) =>
      (!idReceta || Number(comentario.idReceta) === Number(idReceta)) &&
      (!soloConFoto || Boolean(comentario.imagen ?? comentario.imagenUrl)),
  )
