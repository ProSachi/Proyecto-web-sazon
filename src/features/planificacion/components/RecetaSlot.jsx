const ICONOS = { desayuno: '☕', almuerzo: '🍽️', merienda: '🍪', cena: '🌙' };

export default function RecetaSlot({ momento, etiqueta, tiempo, recetas, onAgregar, onQuitar }) {
  const estado = recetas.length ? 'ocupado' : 'vacio';

  return (
    <li className={`planificador-receta-slot planificador-receta-slot--${estado} planificador-receta-slot--${momento}`}>
      <span className="planificador-receta-slot__tiempo">
        <span aria-hidden="true">{ICONOS[momento]}</span> {tiempo}
      </span>

      {recetas.length === 0 && <span className="planificador-receta-slot__vacio">Vacío</span>}

      <ul className="planificador-lista">
        {recetas.map((receta) => (
          <li key={receta.indice} className="planificador-chip">
            <span>
              <strong>{receta.nombre}</strong>
              <small>⏱ {receta.tiempo} min</small>
            </span>
            <button type="button" aria-label={`Quitar ${receta.nombre}`} onClick={() => onQuitar(receta.indice)}>
              ✕
            </button>
          </li>
        ))}
      </ul>

      <button type="button" className="planificador-btn-agregar" aria-label={`Agregar receta a ${etiqueta}`} onClick={onAgregar}>
        + Agregar
      </button>
    </li>
  );
}