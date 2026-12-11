import { Link, useParams } from 'react-router-dom'
import EncabezadoComunidad from '@/features/comunidad/components/EncabezadoComunidad'
import EnlacePerfil from '@/features/comunidad/components/EnlacePerfil'
import EstadoVista from '@/features/comunidad/components/EstadoVista'
import FavoritoReceta from '@/features/comunidad/components/FavoritoReceta'
import PanelCalificacion from '@/features/comunidad/components/PanelCalificacion'
import PanelComentarios from '@/features/comunidad/components/PanelComentarios'
import SeccionTitulo from '@/features/comunidad/components/SeccionTitulo'
import { buscarReceta } from '@/features/comunidad/services/comunidad'
import styles from './RecetaComunidadPage.module.css'

function RecetaComunidadPage() {
  const { idReceta } = useParams()
  const receta = buscarReceta(idReceta)

  if (!receta) {
    return (
      <EstadoVista
        tipo="vacio"
        titulo="No encontramos esta receta"
        mensaje="Puede que el enlace esté incompleto o que la receta ya no exista."
        accion={<Link to="/comunidad/favoritos">Volver a las recetas</Link>}
      />
    )
  }

  return (
    <section className={styles.pagina} key={receta.id}>
      <EncabezadoComunidad
        etiqueta={`${receta.marca} · ${receta.categoria}`}
        titulo={receta.nombre}
        descripcion={`${receta.descripcion} ${receta.tiempo} · ${receta.porciones} porciones.`}
        accion={
          <div className={styles.acciones}>
            <EnlacePerfil />
            <FavoritoReceta idReceta={receta.id} />
          </div>
        }
      />
      <Link to="/comunidad/favoritos" className={styles.volver}>
        ← Volver a las recetas
      </Link>

      <section className={styles.seccion} aria-labelledby="valoraciones-titulo">
        <SeccionTitulo id="valoraciones-titulo" sobretitulo="Valoraciones" titulo="¿Qué tal te quedó?" />
        <PanelCalificacion idReceta={receta.id} />
      </section>

      <PanelComentarios idReceta={receta.id} />
    </section>
  )
}

export default RecetaComunidadPage
