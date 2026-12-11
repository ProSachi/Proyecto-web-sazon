import { useState } from 'react'
import Dialogo from '@/features/comunidad/components/Dialogo'
import { IconoBandera } from '@/features/comunidad/components/Iconos'
import { useEnviarReporte } from '@/features/comunidad/hooks/useReportes'
import formulario from './FormularioDialogo.module.css'
import styles from './ModalReporte.module.css'

const MOTIVOS_REPORTE = [
  'Lenguaje ofensivo',
  'Contenido engañoso',
  'Spam o publicidad',
  'Contenido duplicado',
  'Información inadecuada',
  'Privacidad',
  'Otro motivo',
]

const DATOS_INICIALES = { motivo: '', descripcion: '' }
const MINIMO_DESCRIPCION = 10

function FormularioReporte({ tipo, idContenido, idReceta, onEnviado, onCancelar }) {
  const [datos, setDatos] = useState(DATOS_INICIALES)
  const [aviso, setAviso] = useState('')
  const { enviar, enviando, error } = useEnviarReporte()

  const handleChange = (evento) => {
    const { name, value } = evento.target
    setDatos((actuales) => ({ ...actuales, [name]: value }))
  }

  const handleSubmit = async (evento) => {
    evento.preventDefault()
    if (!datos.motivo) return setAviso('Selecciona un motivo.')
    if (datos.descripcion.trim().length < MINIMO_DESCRIPCION) {
      return setAviso(`Cuéntanos un poco más (mínimo ${MINIMO_DESCRIPCION} caracteres).`)
    }
    setAviso('')
    const reporte = await enviar({ tipo, idContenido, idReceta, ...datos })
    if (reporte) onEnviado(reporte)
  }

  return (
    <form className={formulario.formulario} onSubmit={handleSubmit} noValidate>
      <label htmlFor="reporte-motivo" className={formulario.etiqueta}>
        Motivo
      </label>
      <select
        id="reporte-motivo"
        name="motivo"
        className={formulario.campo}
        value={datos.motivo}
        onChange={handleChange}
      >
        <option value="">Selecciona un motivo</option>
        {MOTIVOS_REPORTE.map((motivo) => (
          <option key={motivo} value={motivo}>
            {motivo}
          </option>
        ))}
      </select>

      <label htmlFor="reporte-descripcion" className={formulario.etiqueta}>
        Descripción
      </label>
      <textarea
        id="reporte-descripcion"
        name="descripcion"
        className={formulario.campo}
        rows={4}
        placeholder="Cuéntanos qué viste para que moderación lo revise."
        value={datos.descripcion}
        onChange={handleChange}
      />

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
          {enviando ? 'Enviando…' : 'Enviar reporte'}
        </button>
      </div>
    </form>
  )
}

function ModalReporte({ tipo, idContenido, idReceta, descripcion, compacto = false }) {
  const [abierto, setAbierto] = useState(false)
  const [confirmacion, setConfirmacion] = useState('')
  const etiqueta = tipo === 'receta' ? 'Reportar receta' : 'Reportar comentario'
  const cerrar = () => setAbierto(false)

  return (
    <span className={styles['comunidad-reporte']}>
      <button
        type="button"
        className={compacto ? styles.icono : styles.boton}
        aria-label={compacto ? `${etiqueta}: ${descripcion}` : undefined}
        title={etiqueta}
        onClick={() => {
          setConfirmacion('')
          setAbierto(true)
        }}
      >
        <IconoBandera tamano={14} />
        {!compacto && etiqueta}
      </button>
      {confirmacion && (
        <span className={styles.confirmacion} role="status">
          {confirmacion}
        </span>
      )}
      {abierto && (
        <Dialogo
          sobretitulo={descripcion}
          titulo={etiqueta}
          descripcion="Cuéntanos qué debemos revisar. Tu reporte ayuda a mantener una comunidad segura."
          icono={<IconoBandera tamano={18} />}
          onCerrar={cerrar}
        >
          <FormularioReporte
            tipo={tipo}
            idContenido={idContenido}
            idReceta={idReceta}
            onCancelar={cerrar}
            onEnviado={(reporte) => {
              setConfirmacion(`Reporte #${reporte.id} enviado a moderación.`)
              cerrar()
            }}
          />
        </Dialogo>
      )}
    </span>
  )
}

export default ModalReporte
