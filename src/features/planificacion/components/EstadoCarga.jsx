export default function EstadoCarga({ cargando, error }) {
  if (cargando) {
    return <p className="planificador-estado" role="status">Cargando plan semanal...</p>;
  }

  if (error) {
    return <p className="planificador-estado planificador-estado--error" role="alert">{error}</p>;
  }

  return null;
}