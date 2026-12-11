const TIPOS_IMAGEN_PERMITIDOS = ['image/jpeg', 'image/png', 'image/webp']

export function validarImagen(archivo, maxMB = 5) {
  if (
    !archivo ||
    typeof archivo.type !== 'string' ||
    typeof archivo.size !== 'number'
  ) {
    return {
      esValida: false,
      error: 'Selecciona un archivo de imagen válido.',
    }
  }

  if (!TIPOS_IMAGEN_PERMITIDOS.includes(archivo.type)) {
    return {
      esValida: false,
      error: 'El formato debe ser JPG, PNG o WebP.',
    }
  }

  if (!Number.isFinite(maxMB) || maxMB <= 0 || archivo.size > maxMB * 1024 * 1024) {
    return {
      esValida: false,
      error: `La imagen debe pesar máximo ${maxMB} MB.`,
    }
  }

  return { esValida: true, error: '' }
}
