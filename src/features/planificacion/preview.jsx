import { createRoot } from 'react-dom/client';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import PlanSemanalPage from './pages/PlanSemanalPage';

export function mostrarVista(semana = 34) {
  const contenedor = document.createElement('div');
  contenedor.style.cssText =
    'position:fixed;inset:0;z-index:9999;overflow:auto;padding:1rem;background:var(--color-bg-main)';
  document.body.appendChild(contenedor);

  createRoot(contenedor).render(
    <MemoryRouter initialEntries={[`/plan/${semana}`]}>
      <Routes>
        <Route path="/plan/:semana" element={<PlanSemanalPage />} />
      </Routes>
    </MemoryRouter>,
  );
}