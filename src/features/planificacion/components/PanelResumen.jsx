import { useMemo } from 'react'
import { contarItems } from '@/features/planificacion/utils/itemCompra'

function PanelResumen({ items }) {
  // Se recalcula solo cuando cambia la lista.
  const { total, comprados, pendientes } = useMemo(() => contarItems(items), [items])

  return (
    <section
      className="planificador-panel"
      aria-labelledby="planificador-resumen-compras-titulo"
    >
      <h2 id="planificador-resumen-compras-titulo">Resumen de compras</h2>

      {/* aria-live: los lectores de pantalla anuncian el cambio de los contadores. */}
      <dl className="planificador-stats" aria-live="polite">
        <div className="planificador-tarjeta">
          <dt>Total de ítems</dt>
          <dd>{total}</dd>
        </div>
        <div className="planificador-tarjeta">
          <dt>Comprados</dt>
          <dd>{comprados}</dd>
        </div>
        <div className="planificador-tarjeta">
          <dt>Pendientes</dt>
          <dd>{pendientes}</dd>
        </div>
      </dl>
    </section>
  )
}

export default PanelResumen