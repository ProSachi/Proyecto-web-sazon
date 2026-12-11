import { Link, useParams } from 'react-router-dom'
import EncabezadoComunidad from '@/features/comunidad/components/EncabezadoComunidad'
import EstadoVista from '@/features/comunidad/components/EstadoVista'
import FavoritoReceta from '@/features/comunidad/components/FavoritoReceta'
import FormularioComentario from '@/features/comunidad/components/FormularioComentario'
import ImagenReceta from '@/features/comunidad/components/ImagenReceta'
import ListaComentarios from '@/features/comunidad/components/ListaComentarios'
import ModalColeccion from '@/features/comunidad/components/ModalColeccion'
import ModalReporte from '@/features/comunidad/components/ModalReporte'
import ResumenEstrellas from '@/features/comunidad/components/ResumenEstrellas'
import SeccionTitulo from '@/features/comunidad/components/SeccionTitulo'
import { SECCION_INICIAL } from '@/features/comunidad/data/seccionesComunidad'
import { useResenasReceta } from '@/features/comunidad/hooks/useResenasReceta'
import { buscarReceta } from '@/features/comunidad/services/comunidad'
import comun from './PaginaComunidad.module.css'
import styles from './RecetaComunidadPage.module.css'

const RUTA_VOLVER = `/comunidad/${SECCION_INICIAL}`

function DetalleReceta({ receta }) {
  const {
    comentarios,
    isLoading,
    isSubmitting,
    error,
    empty,
    resumen,
    cargandoResumen,
    errorResumen,
    publicarResena,
    eliminarResena,
    idUsuarioActual,
  } = useResenasReceta(receta.id)

  return (
    <section className={comun.pagina}>
      <EncabezadoComunidad
        etiqueta={`${receta.marca} · ${receta.categoria}`}
        titulo={receta.nombre}
        descripcion={`${receta.descripcion} ${receta.tiempo} · ${receta.porciones} porciones.`}
        accion={
          <div className={styles.acciones}>
            <ModalColeccion idReceta={receta.id} nombreReceta={receta.nombre} />
            <ModalReporte tipo="receta" idContenido={receta.id} idReceta={receta.id} descripcion={receta.nombre} />
            <FavoritoReceta idReceta={receta.id} />
          </div>
        }
        aside={
          <figure className={styles.portada}>
            <ImagenReceta src={receta.imagen} alt={receta.nombre} tamano="completa" />
            {!cargandoResumen && resumen.total > 0 && (
              <figcaption className={styles.nota}>
                ★ {resumen.promedio.toFixed(1)} <small>/ 5 · {resumen.total} votos</small>
              </figcaption>
            )}
          </figure>
        }
      />
      <Link to={RUTA_VOLVER} className={styles.volver}>
        ← Volver a las recetas
      </Link>

      <section className={styles.valoraciones} aria-labelledby="valoraciones-titulo">
        <div className={comun.seccion}>
          <SeccionTitulo id="valoraciones-titulo" sobretitulo="Valoraciones" titulo="Distribución de puntuación" />
          <ResumenEstrellas resumen={resumen} cargando={cargandoResumen} error={errorResumen} />
          <p className={styles.aviso}>
            Tu reseña es tu voto: las estrellas que elijas al publicar cuentan en el promedio. Si vuelves a
            publicar, se reemplaza tu voto anterior.
          </p>
        </div>
        <FormularioComentario idReceta={receta.id} onCrearComentario={publicarResena} isSubmitting={isSubmitting} />
      </section>

      <section className={comun.seccion} aria-labelledby={`comentarios-${receta.id}`}>
        <SeccionTitulo
          id={`comentarios-${receta.id}`}
          sobretitulo="Experiencias reales"
          titulo="Reseñas de la comunidad"
          complemento={isLoading ? undefined : `${comentarios.length} comentarios`}
        />
        <ListaComentarios
          comentarios={comentarios}
          isLoading={isLoading}
          error={error}
          empty={empty}
          idUsuarioActual={idUsuarioActual}
          onEliminar={eliminarResena}
          relleno={{
            titulo: '¿Ya la preparaste?',
            mensaje: 'Usa el formulario de arriba para calificarla y subir la foto de tu plato.',
          }}
        />
      </section>
    </section>
  )
}

function RecetaComunidadPage() {
  const { idReceta } = useParams()
  const receta = buscarReceta(idReceta)

  if (!receta) {
    return (
      <EstadoVista
        tipo="vacio"
        titulo="No encontramos esta receta"
        mensaje="Puede que el enlace esté incompleto o que la receta ya no exista."
        accion={<Link to={RUTA_VOLVER}>Volver a las recetas</Link>}
      />
    )
  }

  return <DetalleReceta key={receta.id} receta={receta} />
}

export default RecetaComunidadPage
