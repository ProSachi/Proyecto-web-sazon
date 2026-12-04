import { useState } from 'react';
import { filtrarRecetas } from '@/features/planificacion/utils/planUtils';

export default function PanelRecetas({ recetas, destino, onElegir }) {
  const [busqueda, setBusqueda] = useState('');
  const visibles = busqueda.trim() || destino ? filtrarRecetas(recetas, busqueda) : [];

  return (
    <aside className="planificador-panel" aria-labelledby="recetas-titulo">
      <h3 id="recetas-titulo">Recetas disponibles</h3>
      <label htmlFor="filtro-recetas">Escribe una inicial</label>
      <input id="filtro-recetas" className="planificador-campo" type="search" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
      <p role="status">
        {destino ? `Agregando a: ${destino.etiqueta}` : 'Elige un bloque con «Agregar».'}
      </p>
      {busqueda && visibles.length === 0 && <p>No se encontró ningún registro.</p>}
      <ul className="planificador-lista planificador-panel__lista">
        {visibles.map((receta) => (
          <li key={receta.id}>
            <button type="button" className="planificador-item" disabled={!destino} onClick={() => onElegir(receta.id)}>
              <strong>{receta.nombre}</strong>
              <small>{[receta.marca, `${receta.tiempo} min`].filter(Boolean).join(' · ')}</small>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}