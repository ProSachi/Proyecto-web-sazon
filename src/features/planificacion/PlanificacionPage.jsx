import PlanSemanalPage from '@/features/planificacion/pages/PlanSemanalPage';
import styles from '@/features/planificacion/PlanificacionPage.module.css';

function PlanificacionPage() {
  return (
    <section className={styles.module}>
      <h1>Planificador y Lista</h1>
      <p>Construye menús semanales y sincroniza listas inteligentes de compra.</p>
      <PlanSemanalPage />
    </section>
  );
}

export default PlanificacionPage;