import '@/features/planificacion/styles/listaMercado.css'
import { formatearEtiquetaItem, generarIdCheckbox } from '@/features/planificacion/utils/itemCompra'

function ItemCompra({ item, onToggle }) {
  const idCheckbox = generarIdCheckbox(item.id)
  const etiqueta = formatearEtiquetaItem(item)

  // Captura del evento change: avisa al padre con el id y el nuevo estado.
  const manejarCambio = (evento) => onToggle(item.id, evento.target.checked)

  const clasesItem = item.comprado
    ? 'planificador-item-mercado planificador-item-comprado'
    : 'planificador-item-mercado'

  const clasesEtiqueta = item.comprado
    ? 'planificador-item-etiqueta planificador-item-tachado'
    : 'planificador-item-etiqueta'

  return (
    <li className={clasesItem}>
      <input
        type="checkbox"
        id={idCheckbox}
        name={idCheckbox}
        className="planificador-item-checkbox"
        checked={item.comprado}
        onChange={manejarCambio}
        aria-label={`Marcar ${etiqueta} como comprado`}
      />
      <label htmlFor={idCheckbox} className={clasesEtiqueta}>
        {etiqueta}
      </label>
    </li>
  )
}

export default ItemCompra