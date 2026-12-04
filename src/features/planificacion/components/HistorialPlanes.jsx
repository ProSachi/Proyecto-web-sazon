import { useListaPlanes } from '@/features/planificacion/hooks/useListaPlanes';

export default function HistorialPlanes({ semanaActiva, onCargar }) {
  const { planes, error } = useListaPlanes();

  return (
    <section className="planificador-tarjeta planificador-bloque">
      <h2>Historial de planes</h2>
      {error && <p role="alert">{error}</p>}
      <ul className="planificador-lista">
        {planes.map((plan) => (
          <li key={plan.id} className="planificador-item">
            <span><strong>{plan.nombre}</strong> · ID {plan.id} · Semana {plan.semana}</span>
            <button type="button" className="planificador-btn" disabled={plan.semana === semanaActiva} onClick={() => onCargar(plan.semana)}>
              {plan.semana === semanaActiva ? 'Activo' : 'Cargar'}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}