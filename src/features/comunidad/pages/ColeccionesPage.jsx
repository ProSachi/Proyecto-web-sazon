import { Link } from 'react-router-dom'
import EncabezadoComunidad, { PanelDato } from '@/features/comunidad/components/EncabezadoComunidad'
import EstadoVista from '@/features/comunidad/components/EstadoVista'
import { IconoCarpeta } from '@/features/comunidad/components/Iconos'
import RellenoRejilla from '@/features/comunidad/components/RellenoRejilla'
import SeccionTitulo from '@/features/comunidad/components/SeccionTitulo'
import TarjetaColeccion from '@/features/comunidad/components/TarjetaColeccion'
import { useColecciones } from '@/features/comunidad/hooks/useColecciones'
import { useHuecosRejilla } from '@/features/comunidad/hooks/useHuecosRejilla'
import styles from './PaginaComunidad.module.css'

function ColeccionesPage() {
  const { colecciones, cargando, error, vacio, aviso, errorAccion, eliminarColeccion, quitarReceta } = useColecciones()
  const { ref, huecos } = useHuecosRejilla(colecciones.length)
  const totalRecetas = colecciones.reduce((suma, coleccion) => suma + coleccion.recetas.length, 0)

  return (
    <section className={styles.pagina}>
      <EncabezadoComunidad
        etiqueta="Mis colecciones · Comunidad"
        icono={<IconoCarpeta tamano={14} />}
        titulo="Mis colecciones"
        descripcion="Organiza tus recetas por ocasión o por menú semanal. Desde cualquier receta usa «Guardar en colección»."
        aside={<PanelDato valor={colecciones.length} titulo="colecciones" detalle={`${totalRecetas} recetas en total`} />}
      />

      <section className={styles.seccion} aria-labelledby="colecciones-titulo">
        <SeccionTitulo id="colecciones-titulo" sobretitulo="Tu recetario" titulo="Colecciones guardadas" />
        <p className={styles.aviso} role="status">
          {aviso}
        </p>
        {errorAccion && (
          <p className={styles.avisoError} role="alert">
            {errorAccion}
          </p>
        )}
        {cargando && <EstadoVista tipo="cargando" mensaje="Cargando tus colecciones…" />}
        {error && <EstadoVista tipo="error" mensaje={error} />}
        {vacio && (
          <EstadoVista
            tipo="vacio"
            titulo="Todavía no tienes colecciones"
            mensaje="Abre una receta y usa «Guardar en colección» para crear la primera."
            accion={<Link to="/comunidad/valoraciones">Explorar recetas</Link>}
          />
        )}
        {!cargando && !error && !vacio && (
          <ul ref={ref} className={styles.rejilla} aria-label="Mis colecciones">
            {colecciones.map((coleccion) => (
              <li key={coleccion.id}>
                <TarjetaColeccion coleccion={coleccion} onEliminar={eliminarColeccion} onQuitarReceta={quitarReceta} />
              </li>
            ))}
            <RellenoRejilla
              huecos={huecos}
              icono={<IconoCarpeta tamano={22} />}
              titulo="Arma otra colección"
              mensaje="Abre una receta y usa «Guardar en colección» para crear una nueva."
              ruta="/comunidad/valoraciones"
              accion="Elegir receta"
            />
          </ul>
        )}
      </section>
    </section>
  )
}

export default ColeccionesPage
