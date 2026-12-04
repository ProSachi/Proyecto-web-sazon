import ItemCompra from '@/features/planificacion/components/ItemCompra'

function ListaMercado({ items, cargando, error, onToggle }) {
  return (
    <section className="planificador-bloque" aria-labelledby="planificador-lista-mercado-titulo">
      <h2 id="planificador-lista-mercado-titulo">Lista de mercado</h2>

      {error && (
        <p className="planificador-estado planificador-estado--error" role="alert">
          {error}
        </p>
      )}

      {cargando ? (
        <p className="planificador-estado" role="status">Cargando lista de mercado...</p>
      ) : items.length === 0 ? (
        <p className="planificador-estado">No hay ítems en la lista de mercado.</p>
      ) : (
        <ul className="planificador-lista">
          {items.map((item) => (
            <ItemCompra key={item.id} item={item} onToggle={onToggle} />
          ))}
        </ul>
      )}
    </section>
  )
}

export default ListaMercado