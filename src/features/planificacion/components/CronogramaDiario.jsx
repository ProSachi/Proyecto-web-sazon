import { useState } from 'react';

export default function CronogramaDiario({ dias }) {
  const [clave, setClave] = useState('lunes');
  const dia = dias.find((d) => d.clave === clave);

  return (
    <section className="planificador-tarjeta planificador-bloque">
      <h2>Cronograma del día</h2>
      <label htmlFor="dia">Día</label>
      <select id="dia" className="planificador-campo" value={clave} onChange={(e) => setClave(e.target.value)}>
        {dias.map((d) => <option key={d.clave} value={d.clave}>{d.nombre}</option>)}
      </select>
      <ul className="planificador-lista">
        {dia?.comidas.map((comida) => (
          <li key={comida.clave} className="planificador-item">
            <strong>{comida.nombre}</strong>
            <span>{comida.recetas.map((r) => r.nombre).join(' · ') || 'Sin receta agendada'}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}