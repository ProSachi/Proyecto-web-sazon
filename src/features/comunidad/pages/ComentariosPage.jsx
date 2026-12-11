import EncabezadoComunidad, { PanelDato } from '@/features/comunidad/components/EncabezadoComunidad'
import FiltrosComentarios from '@/features/comunidad/components/FiltrosComentarios'
import { IconoChat } from '@/features/comunidad/components/Iconos'
import ListaComentarios from '@/features/comunidad/components/ListaComentarios'
import SeccionTitulo from '@/features/comunidad/components/SeccionTitulo'
import { useComentarios } from '@/features/comunidad/hooks/useComentarios'
import { useFiltroComentarios } from '@/features/comunidad/hooks/useFiltroComentarios'
import styles from './PaginaComunidad.module.css'

function ComentariosPage() {
  const { comentarios, isLoading, error, eliminarComentario, idUsuarioActual } = useComentarios()
  const { filtros, cambiarFiltro, visibles, total, conFoto } = useFiltroComentarios(comentarios)
  const totalConFoto = comentarios.filter((comentario) => comentario.imagen ?? comentario.imagenUrl).length

  return (
    <section className={styles.pagina}>
      <EncabezadoComunidad
        etiqueta="Comentarios · Comunidad"
        icono={<IconoChat tamano={14} />}
        titulo="Lo que dice la comunidad"
        descripcion="Lee las experiencias de otros cocineros, con fotos de sus platos. Para dejar la tuya, entra a la receta que preparaste."
        aside={<PanelDato valor={comentarios.length} titulo="comentarios" detalle={`${totalConFoto} con foto`} />}
      />

      <section className={styles.seccion} aria-labelledby="resenas-titulo">
        <SeccionTitulo
          id="resenas-titulo"
          sobretitulo="Aportes culinarios"
          titulo="Comentarios recientes"
          complemento={isLoading ? undefined : `${visibles.length} comentarios`}
        />
        <FiltrosComentarios filtros={filtros} onCambiar={cambiarFiltro} total={total} conFoto={conFoto} />
        <ListaComentarios
          comentarios={visibles}
          isLoading={isLoading}
          error={error}
          empty={!isLoading && !error && visibles.length === 0}
          conReceta
          idUsuarioActual={idUsuarioActual}
          onEliminar={eliminarComentario}
        />
      </section>
    </section>
  )
}

export default ComentariosPage
