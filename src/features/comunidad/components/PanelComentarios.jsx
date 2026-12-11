import FormularioComentario from '@/features/comunidad/components/FormularioComentario'
import ListaComentarios from '@/features/comunidad/components/ListaComentarios'
import SeccionTitulo from '@/features/comunidad/components/SeccionTitulo'
import { useComentarios } from '@/features/comunidad/hooks/useComentarios'
import styles from './PanelComentarios.module.css'

function PanelComentarios({ idReceta }) {
  const { comentarios, isLoading, isSubmitting, error, empty, agregarComentario } = useComentarios(idReceta)

  return (
    <div className={styles['comunidad-panel-comentarios']}>
      <FormularioComentario idReceta={idReceta} onCrearComentario={agregarComentario} isSubmitting={isSubmitting} />
      <section className={styles.seccion} aria-labelledby={`comentarios-${idReceta}`}>
        <SeccionTitulo
          id={`comentarios-${idReceta}`}
          sobretitulo="Experiencias reales"
          titulo="Lo que dicen quienes la prepararon"
          complemento={isLoading ? undefined : `${comentarios.length} comentarios`}
        />
        <ListaComentarios comentarios={comentarios} isLoading={isLoading} error={error} empty={empty} />
      </section>
    </div>
  )
}

export default PanelComentarios
