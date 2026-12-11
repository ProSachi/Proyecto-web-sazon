import { Link } from 'react-router-dom'
import ModalReporte from '@/features/comunidad/components/ModalReporte'
import { useInclinacion3D } from '@/features/comunidad/hooks/useInclinacion3D'
import { buscarReceta } from '@/features/comunidad/services/comunidad'
import { fechaIso, formatearFecha } from '@/features/comunidad/utils/formatearFecha'
import styles from './ComentarioCard.module.css'

const iniciales = (nombre = '') =>
  nombre
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0].toUpperCase())
    .join('')

function ComentarioCard({ comentario = {}, conReceta = false }) {
  const inclinacion = useInclinacion3D(5)
  const autor = comentario.autor ?? 'Usuario'
  const texto = comentario.texto ?? comentario.comentario ?? ''
  const calificacion = Number(comentario.calificacion ?? comentario.puntuacion ?? 0)
  const estrellas = Number.isFinite(calificacion) ? Math.max(0, Math.min(5, Math.round(calificacion))) : 0
  const foto = comentario.imagenUrl ?? comentario.imagen
  const receta = conReceta ? buscarReceta(comentario.idReceta) : null

  return (
    <article className={styles['comunidad-comentario-card']} {...inclinacion}>
      <header className={styles.cabecera}>
        <span className={styles.avatar} aria-hidden="true">
          {iniciales(autor)}
        </span>
        <div className={styles.identidad}>
          <h3 className={styles.autor}>{autor}</h3>
          <p className={styles.meta}>
            <time dateTime={fechaIso(comentario.fecha)}>{formatearFecha(comentario.fecha)}</time>
            {receta && (
              <>
                {' · '}
                <Link to={`/comunidad/recetas/${receta.id}`} className={styles.receta}>
                  {receta.nombre}
                </Link>
              </>
            )}
          </p>
        </div>
        <ModalReporte
          tipo="comentario"
          idContenido={comentario.id}
          idReceta={comentario.idReceta}
          descripcion={`Comentario de ${autor}`}
          compacto
        />
      </header>

      <span className={styles.estrellas} aria-label={`${estrellas} de 5 estrellas`}>
        <span aria-hidden="true">{'★'.repeat(estrellas) + '☆'.repeat(5 - estrellas)}</span>
      </span>
      <p className={styles.texto}>{texto}</p>
      {foto && (
        <figure className={styles.figura}>
          <img src={foto} alt={`Plato de ${autor}`} loading="lazy" />
        </figure>
      )}
    </article>
  )
}

export default ComentarioCard
