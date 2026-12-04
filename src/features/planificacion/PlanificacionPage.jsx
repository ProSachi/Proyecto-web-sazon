import PlanSemanalPage from '@/features/planificacion/pages/PlanSemanalPage';
import PanelResumen from '@/features/planificacion/components/PanelResumen';
import ListaMercado from '@/features/planificacion/components/ListaMercado';
import { useListaMercado } from '@/features/planificacion/hooks/useListaMercado';
import styles from '@/features/planificacion/PlanificacionPage.module.css';

function PlanificacionPage() {
  const { items, cargando, error, cambiarEstadoItem } = useListaMercado();

  return (
    <section className={styles.module}>
      <h1>Planificador y Lista</h1>
      <p>Construye menús semanales y sincroniza listas inteligentes de compra.</p>
      <PlanSemanalPage />
      <PanelResumen items={items} />
      <ListaMercado
        items={items}
        cargando={cargando}
        error={error}
        onToggle={cambiarEstadoItem}
      />
    </section>
  );
}

export default PlanificacionPage;