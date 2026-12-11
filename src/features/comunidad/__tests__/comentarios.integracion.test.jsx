// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TOKEN_KEY, USER_KEY } from '@/core/api/axiosClient'
import { AuthProvider } from '@/core/context/AuthContext'
import ComunidadRutas from '@/features/comunidad/routes/ComunidadRutas'
import { reiniciarComentariosLocales } from '@/features/comunidad/services/comunidadService'

vi.mock('@/features/comunidad/components/hero/Modelos3D', () => ({ default: () => null }))

function renderizarComentarios() {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={['/comunidad/comentarios']}>
        <Routes>
          <Route path="/comunidad/*" element={<ComunidadRutas />} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  )
}

beforeEach(() => {
  localStorage.setItem(TOKEN_KEY, 'demo-token')
  localStorage.setItem(USER_KEY, JSON.stringify({ name: 'Invitado Sazón', role: 'viewer' }))
  reiniciarComentariosLocales()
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
