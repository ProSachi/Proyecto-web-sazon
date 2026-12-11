import EncabezadoComunidad, { PanelDato } from '@/features/comunidad/components/EncabezadoComunidad'
import EstadoVista from '@/features/comunidad/components/EstadoVista'
import { IconoEscudo } from '@/features/comunidad/components/Iconos'
import SeccionTitulo from '@/features/comunidad/components/SeccionTitulo'
import TablaReportes from '@/features/comunidad/components/TablaReportes'
import { useReportes } from '@/features/comunidad/hooks/useReportes'
import styles from './PaginaComunidad.module.css'

const ESTADOS = [
  { clave: 'pendiente', etiqueta: 'Pendientes' },
  { clave: 'aprobado', etiqueta: 'Aprobados' },
  { clave: 'bloqueado', etiqueta: 'Bloqueados' },
]

function ModeracionPage() {
  const { reportes, cargando, error, vacio, actualizando, cambiarEstado, contar } = useReportes()

  return (
    <section className={styles.pagina}>
      <EncabezadoComunidad
        etiqueta="Moderación · Comunidad"
        icono={<IconoEscudo tamano={14} />}
        titulo="Reportes y moderación"
        descripcion="Revisa lo que la comunidad reportó y mantén las reseñas útiles, respetuosas y seguras."
        aside={<PanelDato valor={contar('pendiente')} titulo="pendientes" detalle="por revisar" />}
      />

      <ul className={styles.estadisticas} aria-label="Resumen de reportes">
        {ESTADOS.map(({ clave, etiqueta }) => (
          <li key={clave} className={`${styles.estadistica} ${styles[clave]}`}>
            <span className={styles.numero}>{cargando ? '…' : contar(clave)}</span>
            <span className={styles.etiquetaDato}>{etiqueta}</span>
          </li>
        ))}
      </ul>

      <section className={styles.seccion} aria-labelledby="bandeja-titulo">
        <SeccionTitulo
          id="bandeja-titulo"
          sobretitulo="Bandeja de entrada"
          titulo="Contenido reportado"
          complemento={`${reportes.length} reportes`}
        />
        {cargando && <EstadoVista tipo="cargando" mensaje="Cargando reportes…" />}
        {error && <EstadoVista tipo="error" mensaje={error} />}
        {vacio && <EstadoVista tipo="vacio" titulo="Todo en orden" mensaje="No hay reportes por revisar." />}
        {!cargando && !vacio && reportes.length > 0 && (
          <TablaReportes reportes={reportes} actualizando={actualizando} onCambiarEstado={cambiarEstado} />
        )}
      </section>
    </section>
  )
}

export default ModeracionPage
