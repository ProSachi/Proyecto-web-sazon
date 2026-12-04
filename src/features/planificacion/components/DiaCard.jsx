import RecetaSlot from '@/features/planificacion/components/RecetaSlot';

export default function DiaCard({ dia, onSeleccionar, onQuitar }) {
  const llenos = dia.comidas.filter((comida) => comida.recetas.length > 0).length;
  const total = dia.comidas.length;

  return (
    <article className="planificador-dia-card" aria-label={dia.nombre}>
      <header className="planificador-dia-card__cabecera">
        <h3 className="planificador-dia-card__titulo">
          <abbr title={dia.nombre}>{dia.corto}</abbr>
        </h3>
        <span className="planificador-dia-card__conteo">{llenos} de {total} comidas</span>
        <progress
          className="planificador-dia-card__progreso"
          max={total}
          value={llenos}
          aria-label={`Comidas planeadas del ${dia.nombre}`}
        />
      </header>

      <ul className="planificador-lista planificador-dia-card__cuerpo">
        {dia.comidas.map((comida) => {
          const etiqueta = `${comida.nombre} del ${dia.nombre}`;
          return (
            <RecetaSlot
              key={comida.clave}
              momento={comida.clave}
              etiqueta={etiqueta}
              tiempo={comida.nombre}
              recetas={comida.recetas}
              onAgregar={() => onSeleccionar({ dia: dia.clave, tiempoComida: comida.clave, etiqueta })}
              onQuitar={onQuitar}
            />
          );
        })}
      </ul>
    </article>
  );
}