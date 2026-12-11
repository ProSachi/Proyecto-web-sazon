import { useRef, useState } from 'react'
import Dialogo from '@/features/comunidad/components/Dialogo'
import { IconoPapelera } from '@/features/comunidad/components/Iconos'
import formulario from './FormularioDialogo.module.css'
import styles from './ConfirmarEliminar.module.css'

function ConfirmarEliminar({ etiqueta, titulo, mensaje, textoConfirmar = 'Eliminar', onConfirmar, compacto = false }) {
  const [abierto, setAbierto] = useState(false)
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState('')
  const botonRef = useRef(null)

  const enfocarLista = (lista) => {
    requestAnimationFrame(() => {
      if (!lista?.isConnected) return
      lista.setAttribute('tabindex', '-1')
      lista.focus()
    })
  }

  const cerrar = () => {
    if (!enviando) setAbierto(false)
  }

  const confirmar = async () => {
    setEnviando(true)
    setError('')
    const lista = botonRef.current?.closest('ul[aria-label]')
    try {
      const resultado = await onConfirmar()
      if (resultado === false) {
        setEnviando(false)
        return
      }
      setAbierto(false)
      enfocarLista(lista)
    } catch (err) {
      setError(err?.message || 'No pudimos eliminarlo. Intenta de nuevo.')
      setEnviando(false)
    }
  }

  return (
    <>
      <button
        ref={botonRef}
        type="button"
        className={compacto ? styles.icono : styles['comunidad-eliminar']}
        aria-label={compacto ? etiqueta : undefined}
        title={etiqueta}
        onClick={() => {
          setError('')
          setEnviando(false)
          setAbierto(true)
        }}
      >
        <IconoPapelera tamano={compacto ? 14 : 16} />
        {!compacto && etiqueta}
      </button>
      {abierto && (
        <Dialogo sobretitulo="Esta acción no se puede deshacer" titulo={titulo} icono={<IconoPapelera tamano={18} />} onCerrar={cerrar}>
          <div className={formulario.formulario}>
            <p className={styles.mensaje}>{mensaje}</p>
            {error && (
              <p className={formulario.error} role="alert">
                {error}
              </p>
            )}
            <div className={formulario.acciones}>
              <button type="button" className={formulario.secundario} onClick={cerrar} disabled={enviando}>
                Cancelar
              </button>
              <button type="button" className={styles.peligro} onClick={confirmar} disabled={enviando}>
                {enviando ? 'Eliminando…' : textoConfirmar}
              </button>
            </div>
          </div>
        </Dialogo>
      )}
    </>
  )
}

export default ConfirmarEliminar
