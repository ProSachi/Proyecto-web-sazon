import { useEffect } from 'react';

export function useTeclaEscape(alPresionar) {
  useEffect(() => {
    const manejar = (evento) => {
      if (evento.key === 'Escape') alPresionar();
    };
    document.addEventListener('keydown', manejar);
    return () => document.removeEventListener('keydown', manejar);
  }, [alPresionar]);
}