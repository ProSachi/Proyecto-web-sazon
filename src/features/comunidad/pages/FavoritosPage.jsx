import EncabezadoComunidad, { PanelDato } from '@/features/comunidad/components/EncabezadoComunidad'
import EnlacePerfil from '@/features/comunidad/components/EnlacePerfil'
import { IconoCorazon } from '@/features/comunidad/components/Iconos'
import RejillaRecetas from '@/features/comunidad/components/RejillaRecetas'
import SeccionTitulo from '@/features/comunidad/components/SeccionTitulo'
import { RECETAS_COMUNIDAD } from '@/features/comunidad/services/comunidad'
import { useFavoritos } from '@/features/comunidad/hooks/useFavoritos'
import styles from './FavoritosPage.module.css'

function FavoritosPage() {
  const { total } = useFavoritos()

  return (
    <section className={styles.pagina}>
      <EncabezadoComunidad
        etiqueta="Favoritos · Comunidad"
        icono={<IconoCorazon lleno tamano={14} />}
        titulo="Tus recetas favoritas"
        descripcion="Guarda las recetas que te encantan con el corazón y vuelve a ellas cuando quieras cocinar algo especial."
        accion={<EnlacePerfil />}
        aside={
          <PanelDato valor={total} titulo={total === 1 ? 'receta guardada' : 'recetas guardadas'} detalle="en tu perfil" />
        }
      />

      <section className={styles.seccion} aria-labelledby="recetas-titulo">
        <SeccionTitulo
          id="recetas-titulo"
          sobretitulo="Lo que se cocina hoy"
          titulo="Recetas de la comunidad"
          complemento={`${RECETAS_COMUNIDAD.length} recetas`}
        />
        <RejillaRecetas recetas={RECETAS_COMUNIDAD} etiqueta="Recetas de la comunidad" />
      </section>
    </section>
  )
}

export default FavoritosPage
