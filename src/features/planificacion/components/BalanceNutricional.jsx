import { calcularResumen } from '@/features/planificacion/utils/planUtils';

export default function BalanceNutricional({ dias }) {
  const { kcal } = calcularResumen(dias);

  return (
    <section className="planificador-tarjeta planificador-bloque">
      <h2>Balance nutricional</h2>
      <p>Calorías estimadas de la semana: <strong>{kcal} kcal</strong></p>
      <p>Promedio diario: <strong>{Math.round(kcal / 7)} kcal</strong></p>
    </section>
  );
}