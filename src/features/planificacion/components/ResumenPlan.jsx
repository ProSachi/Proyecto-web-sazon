import { calcularResumen } from '@/features/planificacion/utils/planUtils';

export default function ResumenPlan({ dias }) {
  const { totalRecetas, bloquesLlenos, totalBloques, minutos } = calcularResumen(dias);
  const datos = [
    ['Recetas agendadas', totalRecetas],
    ['Bloques llenos', `${bloquesLlenos}/${totalBloques}`],
    ['Cocina total', `${minutos} min`],
  ];

  return (
    <dl className="planificador-stats">
      {datos.map(([titulo, valor]) => (
        <div key={titulo} className="planificador-tarjeta">
          <dt>{titulo}</dt>
          <dd>{valor}</dd>
        </div>
      ))}
    </dl>
  );
}