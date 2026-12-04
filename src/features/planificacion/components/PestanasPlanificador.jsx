const PESTANAS = [
  { id: 'calendario', texto: 'Calendario semanal' },
  { id: 'cronograma', texto: 'Cronograma diario' },
  { id: 'balance', texto: 'Balance nutricional' },
  { id: 'historial', texto: 'Plantillas y menús' },
];

export default function PestanasPlanificador({ activa, onCambiar }) {
  return (
    <nav className="planificador-pestanas" aria-label="Vistas del planificador">
      {PESTANAS.map((p) => (
        <button key={p.id} type="button" className="planificador-pestana" aria-pressed={activa === p.id} onClick={() => onCambiar(p.id)}>
          {p.texto}
        </button>
      ))}
    </nav>
  );
}