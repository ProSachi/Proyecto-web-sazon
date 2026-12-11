import { fechaIso, formatearFecha } from '@/features/comunidad/utils/formatearFecha'
import styles from './TablaReportes.module.css'

const ACCIONES = [
  { estado: 'aprobado', etiqueta: 'Aprobar' },
  { estado: 'bloqueado', etiqueta: 'Bloquear' },
]

function TablaReportes({ reportes = [], actualizando, onCambiarEstado }) {
  return (
    <div className={styles['comunidad-tabla-reportes']} role="region" aria-label="Tabla de reportes" tabIndex={0}>
      <table className={styles.tabla}>
        <caption className={styles.leyenda}>Reportes recibidos, del más reciente al más antiguo</caption>
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Motivo</th>
            <th scope="col">Receta</th>
            <th scope="col">Reportado por</th>
            <th scope="col">Fecha</th>
            <th scope="col">Estado</th>
            <th scope="col">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {reportes.map((reporte) => (
            <tr key={reporte.id}>
              <td className={styles.id}>#{reporte.id}</td>
              <td>
                <strong className={styles.motivo}>{reporte.motivo}</strong>
                <span className={styles.detalle}>
                  {reporte.tipo === 'receta' ? 'Receta' : 'Comentario'} · {reporte.descripcion}
                </span>
              </td>
              <td>{reporte.nombreReceta}</td>
              <td>{reporte.nombreUsuario}</td>
              <td className={styles.fecha}>
                <time dateTime={fechaIso(reporte.fecha)}>{formatearFecha(reporte.fecha)}</time>
              </td>
              <td>
                <span className={`${styles.estado} ${styles[reporte.estado] ?? ''}`}>{reporte.estado}</span>
              </td>
              <td>
                {reporte.estado === 'pendiente' ? (
                  <div className={styles.acciones}>
                    {ACCIONES.map(({ estado, etiqueta }) => (
                      <button
                        key={estado}
                        type="button"
                        className={`${styles.accion} ${styles[`accion-${estado}`]}`}
                        disabled={actualizando === reporte.id}
                        aria-label={`${etiqueta} reporte #${reporte.id}`}
                        onClick={() => onCambiarEstado(reporte.id, estado)}
                      >
                        {etiqueta}
                      </button>
                    ))}
                  </div>
                ) : (
                  <span className={styles.resuelto}>Resuelto</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TablaReportes
