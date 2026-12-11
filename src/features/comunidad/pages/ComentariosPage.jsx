import EncabezadoComunidad from '@/features/comunidad/components/EncabezadoComunidad'
import FormularioComentario from '@/features/comunidad/components/FormularioComentario'
import { IconoChat } from '@/features/comunidad/components/Iconos'
import ListaComentarios from '@/features/comunidad/components/ListaComentarios'
import SeccionTitulo from '@/features/comunidad/components/SeccionTitulo'
import { useComentarios } from '@/features/comunidad/hooks/useComentarios'
import { RECETAS_COMUNIDAD } from '@/features/comunidad/services/comunidad'
import styles from './ComentariosPage.module.css'

const RECETA_COMENTARIOS = RECETAS_COMUNIDAD[0]

function ComentariosPage() {
  const { comentarios, isLoading, isSubmitting, error, empty, agregarComentario } = useComentarios(
    RECETA_COMENTARIOS.id,
  )

  return (
    <section className={styles.pagina}>
      <EncabezadoComunidad
        etiqueta="Comentarios · Comunidad"
        icono={<IconoChat tamano={14} />}
        titulo="Lo que dice la comunidad"
        descripcion="Lee las experiencias de otros cocineros y descubre trucos para preparar cada receta."
      />

      <FormularioComentario
        idReceta={RECETA_COMENTARIOS.id}
        onCrearComentario={agregarComentario}
        isSubmitting={isSubmitting}
      />

      <section className={styles.seccion} aria-labelledby="resenas-titulo">
        <SeccionTitulo
          id="resenas-titulo"
          sobretitulo="Experiencias reales"
          titulo={RECETA_COMENTARIOS.nombre}
          complemento={isLoading ? undefined : `${comentarios.length} comentarios`}
        />
        <ListaComentarios comentarios={comentarios} isLoading={isLoading} error={error} empty={empty} />
      </section>
    </section>
  )
}

export default ComentariosPage
