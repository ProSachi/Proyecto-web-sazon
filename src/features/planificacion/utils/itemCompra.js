// Funciones puras: sin estado, sin DOM, sin efectos secundarios.

// Id único y estable para enlazar <input id> con <label htmlFor>.
export const generarIdCheckbox = (idItem) => `planificador-item-${idItem}`

// Arma el texto visible. Ej.: { nombre: 'Pasta Doria', cantidad: 250, unidad: 'g' }
// → 'Pasta Doria 250 g'
export const formatearEtiquetaItem = ({ nombre, cantidad, unidad }) =>
  [nombre, cantidad, unidad].filter(Boolean).join(' ')

// Totales para el panel de resumen.
export const contarItems = (items) => {
  const comprados = items.filter((item) => item.comprado).length
  return {
    total: items.length,
    comprados,
    pendientes: items.length - comprados,
  }
}