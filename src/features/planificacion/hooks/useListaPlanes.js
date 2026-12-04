import { useEffect, useState } from 'react';
import { planServicio } from '@/features/planificacion/services/planServicio';

export function useListaPlanes() {
  const [planes, setPlanes] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;

    const cargar = async () => {
      try {
        const lista = await planServicio.listarTodos();
        if (activo) setPlanes(lista);
      } catch (e) {
        if (activo) setError(e.message);
      }
    };

    cargar();
    return () => {
      activo = false;
    };
  }, []);

  return { planes, error };
}