import { useState } from 'react';
import { useTeclaEscape } from '@/features/planificacion/hooks/useTeclaEscape';
import { planServicio } from '@/features/planificacion/services/planServicio';

export default function NuevoPlanModal({ onCerrar, onCreado }) {
  const [datos, setDatos] = useState({ nombre: '', semana: '' });
  const [error, setError] = useState(null);
  const [creando, setCreando] = useState(false);
  useTeclaEscape(onCerrar);

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setCreando(true);
    try {
      onCreado(await planServicio.crearPlan(datos));
    } catch (err) {
      setError(err.message);
      setCreando(false);
    }
  };

  return (
    <div className="planificador-modal">
      <form className="planificador-modal__caja" role="dialog" aria-modal="true" aria-labelledby="nuevo-plan" onSubmit={enviar} noValidate>
        <h2 id="nuevo-plan">Nuevo plan semanal</h2>
        <label htmlFor="plan-nombre">Nombre del plan</label>
        <input id="plan-nombre" name="nombre" className="planificador-campo" value={datos.nombre} onChange={cambiar} autoFocus />
        <label htmlFor="plan-semana">Número de semana</label>
        <input id="plan-semana" name="semana" type="number" min="1" max="53" className="planificador-campo" value={datos.semana} onChange={cambiar} />
        {error && <p role="alert" className="planificador-estado--error">{error}</p>}
        <button type="submit" className="planificador-btn" disabled={creando}>
          {creando ? 'Creando...' : 'Crear plan'}
        </button>
        <button type="button" className="planificador-btn planificador-btn--secundario" onClick={onCerrar}>
          Cancelar
        </button>
      </form>
    </div>
  );
}