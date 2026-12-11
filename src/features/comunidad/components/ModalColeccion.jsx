import { useState } from 'react'
import Dialogo from '@/features/comunidad/components/Dialogo'
import { IconoCarpeta } from '@/features/comunidad/components/Iconos'
import { useAgregarAColeccion } from '@/features/comunidad/hooks/useAgregarAColeccion'
import { useColecciones } from '@/features/comunidad/hooks/useColecciones'
import formulario from './FormularioDialogo.module.css'
import styles from './ModalColeccion.module.css'

const NUEVA = 'nueva'

function FormularioColeccion({ idReceta, onCancelar }) {
  const { colecciones, cargando, error: errorCarga } = useColecciones()
  const { agregar, enviando, mensaje, error } = useAgregarAColeccion()
  const [seleccion, setSeleccion] = useState('')
  const [nombreNueva, setNombreNueva] = useState('')
  const [aviso, setAviso] = useState('')

  const destino = seleccion || String(colecciones[0]?.id ?? NUEVA)

  const handleSubmit = async (evento) => {
    evento.preventDefault()
    if (destino === NUEVA && !nombreNueva.trim()) return setAviso('Escribe un nombre para la colección.')
    setAviso('')
    await agregar({
      idReceta,
      idColeccion: destino === NUEVA ? null : Number(destino),
      nombreNueva: destino === NUEVA ? nombreNueva : '',
    })
  }

  if (mensaje) {
    return (
      <div className={formulario.formulario}>
        <p className={formulario.exito} role="status">
          {mensaje}
        </p>
        <div className={formulario.acciones}>
          <button type="button" className={formulario.primario} onClick={onCancelar}>
            Listo
          </button>
        </div>
      </div>
    )
  }

  return (
    <form className={formulario.formulario} onSubmit={handleSubmit} noValidate>
      <fieldset className={formulario.grupo} disabled={enviando}>
        <legend className={formulario.leyenda}>Elige dónde guardarla</legend>
        {cargando && <p className={styles.nota}>Cargando tus colecciones…</p>}
        {errorCarga && (
          <p className={formulario.error} role="alert">
            {errorCarga}
          </p>
        )}

        {colecciones.map((coleccion) => {
          const yaEsta = coleccion.recetas.map(Number).includes(Number(idReceta))
          return (
            <label key={coleccion.id} className={formulario.opcion}>
              <input
                type="radio"
                name="coleccion"
                value={coleccion.id}
                checked={destino === String(coleccion.id)}
                onChange={(evento) => setSeleccion(evento.target.value)}
              />
              <span className={formulario.opcionTexto}>
                <strong>{coleccion.nombre}</strong>
                <small>
                  {coleccion.recetas.length} {coleccion.recetas.length === 1 ? 'receta' : 'recetas'}
                  {yaEsta ? ' · ya está aquí' : ''}
                </small>
              </span>
            </label>
          )
        })}

        <label className={formulario.opcion}>
          <input
            type="radio"
            name="coleccion"
            value={NUEVA}
            checked={destino === NUEVA}
            onChange={(evento) => setSeleccion(evento.target.value)}
          />
          <span className={formulario.opcionTexto}>
            <strong>Crear una colección nueva</strong>
          </span>
        </label>

        {destino === NUEVA && (
          <>
            <label htmlFor="coleccion-nombre" className={formulario.etiqueta}>
              Nombre de la colección
            </label>
            <input
              id="coleccion-nombre"
              type="text"
              className={formulario.campo}
              placeholder="Ej.: Cenas en familia"
              value={nombreNueva}
              onChange={(evento) => setNombreNueva(evento.target.value)}
              maxLength={60}
            />
          </>
        )}
      </fieldset>

      {(aviso || error) && (
        <p className={formulario.error} role="alert">
          {aviso || error}
        </p>
      )}

      <div className={formulario.acciones}>
        <button type="button" className={formulario.secundario} onClick={onCancelar}>
          Cancelar
        </button>
        <button type="submit" className={formulario.primario} disabled={enviando}>
          {enviando ? 'Guardando…' : 'Guardar en colección'}
        </button>
      </div>
    </form>
  )
}

function ModalColeccion({ idReceta, nombreReceta }) {
  const [abierto, setAbierto] = useState(false)
  const cerrar = () => setAbierto(false)

  return (
    <>
      <button type="button" className={styles['comunidad-boton-coleccion']} onClick={() => setAbierto(true)}>
        <IconoCarpeta tamano={16} />
        Guardar en colección
      </button>
      {abierto && (
        <Dialogo sobretitulo="Guardar en colección" titulo={nombreReceta} onCerrar={cerrar}>
          <FormularioColeccion idReceta={idReceta} onCancelar={cerrar} />
        </Dialogo>
      )}
    </>
  )
}

export default ModalColeccion
