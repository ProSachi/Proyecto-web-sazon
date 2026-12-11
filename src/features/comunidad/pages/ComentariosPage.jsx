import EncabezadoComunidad from '@/features/comunidad/components/EncabezadoComunidad'
import { IconoChat } from '@/features/comunidad/components/Iconos'
import ListaComentarios from '@/features/comunidad/components/ListaComentarios'
import SeccionTitulo from '@/features/comunidad/components/SeccionTitulo'
import { useComentarios } from '@/features/comunidad/hooks/useComentarios'
import styles from './ComentariosPage.module.css'

function ComentariosPage() {
  const { comentarios, isLoading, error, empty } = useComentarios()

  return (
    <section className={styles.pagina}>
      <EncabezadoComunidad
        etiqueta="Comentarios · Comunidad"
        icono={<IconoChat tamano={14} />}
        titulo="Lo que dice la comunidad"
        descripcion="Lee las experiencias de otros cocineros. Para dejar la tuya, entra a la receta que preparaste."
      />

      <section className={styles.seccion} aria-labelledby="resenas-titulo">
        <SeccionTitulo
          id="resenas-titulo"
          sobretitulo="Experiencias reales"
          titulo="Comentarios recientes"
          complemento={isLoading ? undefined : `${comentarios.length} comentarios`}
        />
        <ListaComentarios comentarios={comentarios} isLoading={isLoading} error={error} empty={empty} conReceta />
      </section>
    </section>
  )
}

export default ComentariosPage
