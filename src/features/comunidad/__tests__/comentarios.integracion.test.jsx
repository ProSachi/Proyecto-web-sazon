// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TOKEN_KEY, USER_KEY } from '@/core/api/axiosClient'
import { AuthProvider } from '@/core/context/AuthContext'
import ComunidadRutas from '@/features/comunidad/routes/ComunidadRutas'
import {
  reiniciarCalificacionesLocales,
  reiniciarComentariosLocales,
} from '@/features/comunidad/services/comunidadService'
import { validarImagen } from '@/features/comunidad/utils/validarImagen'

vi.mock('@/features/comunidad/components/hero/Modelos3D', () => ({ default: () => null }))

function renderizarComentarios() {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={['/comunidad/recetas/128']}>
        <Routes>
          <Route path="/comunidad/*" element={<ComunidadRutas />} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  )
}

const crearArchivo = (nombre, tipo, bytes = 1024) => new File([new Uint8Array(bytes)], nombre, { type: tipo })

beforeEach(() => {
  URL.createObjectURL = vi.fn(() => 'blob:vista-previa')
  URL.revokeObjectURL = vi.fn()
  localStorage.setItem(TOKEN_KEY, 'demo-token')
  localStorage.setItem(USER_KEY, JSON.stringify({ name: 'Invitado Sazón', role: 'viewer' }))
  reiniciarComentariosLocales()
  reiniciarCalificacionesLocales()
})

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.restoreAllMocks()
})

describe('HU 6.2.2 · formulario controlado de comentarios', () => {
  it('no publica sin texto y avisa con role="alert"', async () => {
    const usuario = userEvent.setup()
    renderizarComentarios()

    await usuario.click(await screen.findByRole('button', { name: 'Publicar Valoración' }))

    expect(screen.getByRole('alert').textContent).toBe('Escribe tu opinión antes de publicar.')
  })

  it('publica el comentario con su puntuación y lo muestra primero en la lista', async () => {
    const usuario = userEvent.setup()
    renderizarComentarios()
    await screen.findByRole('list', { name: 'Comentarios de la comunidad' })

    await usuario.click(screen.getByRole('radio', { name: /^4 de 5 estrellas/ }))
    await usuario.type(screen.getByRole('textbox'), 'Le agregué maíz tierno y quedó perfecta')
    expect(screen.getByText('39 / 400')).toBeTruthy()

    await usuario.click(screen.getByRole('button', { name: 'Publicar Valoración' }))

    expect((await screen.findByRole('status')).textContent).toMatch(/Tu comentario fue publicado/)
    expect(screen.getByRole('textbox').value).toBe('')

    const [primero] = within(screen.getByRole('list', { name: 'Comentarios de la comunidad' })).getAllByRole('article')
    expect(within(primero).getByText('Invitado Sazón')).toBeTruthy()
    expect(within(primero).getByText('Le agregué maíz tierno y quedó perfecta')).toBeTruthy()
    expect(within(primero).getByLabelText('4 de 5 estrellas')).toBeTruthy()
  })

  it('si no hay sesión, muestra el error y conserva lo escrito', async () => {
    const usuario = userEvent.setup()
    renderizarComentarios()
    await screen.findByRole('list', { name: 'Comentarios de la comunidad' })
    localStorage.removeItem(TOKEN_KEY)

    await usuario.type(screen.getByRole('textbox'), 'Muy rica')
    await usuario.click(screen.getByRole('button', { name: 'Publicar Valoración' }))

    expect((await screen.findByRole('alert')).textContent).toBe('La sesión expiró')
    expect(screen.getByRole('textbox').value).toBe('Muy rica')
  })
})

describe('HU 6.2.3 · validación de imágenes', () => {
  it('validarImagen acepta JPG, PNG y WebP de hasta 5 MB', () => {
    expect(validarImagen(crearArchivo('plato.png', 'image/png'))).toEqual({ esValida: true, error: '' })
    expect(validarImagen(crearArchivo('plato.gif', 'image/gif')).error).toBe('El formato debe ser JPG, PNG o WebP.')
    expect(validarImagen(crearArchivo('plato.jpg', 'image/jpeg', 6 * 1024 * 1024)).error).toBe(
      'La imagen debe pesar máximo 5 MB.',
    )
    expect(validarImagen(null).esValida).toBe(false)
  })

  it('rechaza un formato no permitido sin mostrar vista previa', async () => {
    const usuario = userEvent.setup({ applyAccept: false })
    const { container } = renderizarComentarios()
    await screen.findByRole('list', { name: 'Comentarios de la comunidad' })

    await usuario.upload(container.querySelector('input[type="file"]'), crearArchivo('plato.gif', 'image/gif'))

    expect(screen.getByRole('alert').textContent).toBe('El formato debe ser JPG, PNG o WebP.')
    expect(screen.queryByAltText('Vista previa del plato')).toBeNull()
  })

  it('publica el comentario con la foto y la muestra en la tarjeta', async () => {
    const usuario = userEvent.setup()
    const { container } = renderizarComentarios()
    await screen.findByRole('list', { name: 'Comentarios de la comunidad' })

    await usuario.upload(container.querySelector('input[type="file"]'), crearArchivo('plato.png', 'image/png'))
    expect(screen.getByAltText('Vista previa del plato')).toBeTruthy()
    expect(screen.getByText('plato.png')).toBeTruthy()

    await usuario.type(screen.getByRole('textbox'), 'Con foto de mi plato')
    await usuario.click(screen.getByRole('button', { name: 'Publicar Valoración' }))

    expect(await screen.findByRole('status')).toBeTruthy()
    expect(screen.queryByAltText('Vista previa del plato')).toBeNull()
    const foto = screen.getByAltText('Plato de Invitado Sazón')
    expect(foto.getAttribute('src')).toMatch(/^data:image\/png;base64,/)
  })
})

describe('Detalle de receta · voto único con la reseña', () => {
  const publicar = async (usuario, estrellas, texto) => {
    await usuario.click(screen.getByRole('radio', { name: new RegExp(`^${estrellas} de 5 estrellas`) }))
    await usuario.type(screen.getByRole('textbox'), texto)
    await usuario.click(screen.getByRole('button', { name: 'Publicar Valoración' }))
    await screen.findByRole('status')
  }

  it('las estrellas de la reseña cuentan en el promedio de la receta', async () => {
    const usuario = userEvent.setup()
    renderizarComentarios()
    expect(await screen.findByLabelText('Promedio 4.6 de 5 estrellas')).toBeTruthy()

    await publicar(usuario, 1, 'Me quedó salada')

    expect(await screen.findByLabelText('Promedio 4.1 de 5 estrellas')).toBeTruthy()
    expect(screen.getByText('4.1 · 8 valoraciones')).toBeTruthy()
  })

  it('si el mismo usuario vuelve a publicar, reemplaza su voto en lugar de sumar otro', async () => {
    const usuario = userEvent.setup()
    renderizarComentarios()
    await screen.findByLabelText('Promedio 4.6 de 5 estrellas')

    await publicar(usuario, 1, 'Primera vez')
    await screen.findByText('4.1 · 8 valoraciones')
    await publicar(usuario, 5, 'Segunda vez, ya me salió')

    expect(await screen.findByText('4.6 · 8 valoraciones')).toBeTruthy()
  })

  it('los comentarios sin foto muestran la imagen de la receta como referencia', async () => {
    renderizarComentarios()

    const lista = await screen.findByRole('list', { name: 'Comentarios de la comunidad' })
    const conFoto = within(lista).getAllByRole('img', { name: /^Plato de / })
    const deReferencia = within(lista).getAllByRole('img', {
      name: 'Foto de referencia de Pasta Penne Doria con Rodajas Ranchera Zenú',
    })
    expect(conFoto.length + deReferencia.length).toBe(3)
    expect(deReferencia.length).toBeGreaterThan(0)
    expect(within(lista).getAllByText('Sin foto del autor · imagen de la receta')).toHaveLength(deReferencia.length)
  })

  it('solo lista los comentarios de esa receta', async () => {
    renderizarComentarios()

    const lista = await screen.findByRole('list', { name: 'Comentarios de la comunidad' })
    expect(within(lista).getAllByRole('article')).toHaveLength(3)
  })
})

describe('Eliminar mi comentario', () => {
  const publicar = async (usuario, estrellas, texto) => {
    await usuario.click(screen.getByRole('radio', { name: new RegExp(`^${estrellas} de 5 estrellas`) }))
    await usuario.type(screen.getByRole('textbox'), texto)
    await usuario.click(screen.getByRole('button', { name: 'Publicar Valoración' }))
    await screen.findByText(texto)
  }

  const nombreBoton = 'Eliminar mi comentario en Pasta Penne Doria con Rodajas Ranchera Zenú'

  it('solo muestra la opción de eliminar en los comentarios propios', async () => {
    const usuario = userEvent.setup()
    renderizarComentarios()
    const lista = await screen.findByRole('list', { name: 'Comentarios de la comunidad' })
    expect(within(lista).queryByRole('button', { name: nombreBoton })).toBeNull()

    await publicar(usuario, 4, 'Muy rica con queso')

    expect(within(lista).getAllByRole('button', { name: nombreBoton })).toHaveLength(1)
  })

  it('pide confirmación, elimina el comentario y quita su voto del promedio', async () => {
    const usuario = userEvent.setup()
    renderizarComentarios()
    await screen.findByLabelText('Promedio 4.6 de 5 estrellas')
    await publicar(usuario, 1, 'Me quedó salada')
    await screen.findByText('4.1 · 8 valoraciones')

    await usuario.click(screen.getByRole('button', { name: nombreBoton }))
    const dialogo = await screen.findByRole('dialog', { name: 'Eliminar comentario' })
    await usuario.click(within(dialogo).getByRole('button', { name: 'Cancelar' }))
    expect(screen.getByText('Me quedó salada')).toBeTruthy()

    await usuario.click(screen.getByRole('button', { name: nombreBoton }))
    await usuario.click(
      within(await screen.findByRole('dialog', { name: 'Eliminar comentario' })).getByRole('button', {
        name: 'Eliminar',
      }),
    )

    expect(await screen.findByLabelText('Promedio 4.6 de 5 estrellas')).toBeTruthy()
    expect(screen.queryByText('Me quedó salada')).toBeNull()
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('al borrar el último comentario vuelve a contar el voto del anterior', async () => {
    const usuario = userEvent.setup()
    renderizarComentarios()
    await screen.findByLabelText('Promedio 4.6 de 5 estrellas')
    await publicar(usuario, 1, 'Primera vez')
    await publicar(usuario, 5, 'Segunda vez')
    await screen.findByText('4.6 · 8 valoraciones')

    const segunda = screen.getByText('Segunda vez').closest('article')
    await usuario.click(within(segunda).getByRole('button', { name: nombreBoton }))
    await usuario.click(
      within(await screen.findByRole('dialog', { name: 'Eliminar comentario' })).getByRole('button', {
        name: 'Eliminar',
      }),
    )

    expect(await screen.findByText('4.1 · 8 valoraciones')).toBeTruthy()
    expect(screen.getByText('Primera vez')).toBeTruthy()
  })
})
