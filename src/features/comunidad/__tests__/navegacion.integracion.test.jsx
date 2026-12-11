// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TOKEN_KEY, USER_KEY } from '@/core/api/axiosClient'
import { AuthProvider } from '@/core/context/AuthContext'
import ComunidadRutas from '@/features/comunidad/routes/ComunidadRutas'
import { comunidadService, reiniciarFavoritosLocales } from '@/features/comunidad/services/comunidadService'

vi.mock('@/features/comunidad/components/hero/Modelos3D', () => ({ default: () => null }))

function renderizarEn(ruta) {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={[ruta]}>
        <Routes>
          <Route path="/comunidad/*" element={<ComunidadRutas />} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  )
}

const pestanas = () => screen.getByRole('navigation', { name: 'Secciones de Comunidad' })

const pestanaActiva = () => within(pestanas()).getByRole('link', { current: 'page' })

beforeEach(() => {
  localStorage.setItem(TOKEN_KEY, 'demo-token')
  localStorage.setItem(USER_KEY, JSON.stringify({ name: 'Invitado Sazón', role: 'viewer' }))
  reiniciarFavoritosLocales()
})

afterEach(() => {
  cleanup()
  localStorage.clear()
})

describe('Navegación de Comunidad por pestañas', () => {
  it('muestra una pestaña por tabla, sin nombres de integrantes', () => {
    renderizarEn('/comunidad/favoritos')

    const enlaces = within(pestanas()).getAllByRole('link').map((enlace) => enlace.textContent)
    expect(enlaces).toEqual(['Favoritos', 'Calificaciones', 'Comentarios'])
  })

  it('/comunidad redirige a Favoritos y marca su pestaña', async () => {
    renderizarEn('/comunidad')

    expect(await screen.findByRole('heading', { level: 1, name: 'Tus recetas favoritas' })).toBeTruthy()
    expect(pestanaActiva().textContent).toBe('Favoritos')
  })

  it('las pestañas llevan a Calificaciones y Comentarios', async () => {
    const usuario = userEvent.setup()
    renderizarEn('/comunidad/favoritos')

    await usuario.click(within(pestanas()).getByRole('link', { name: 'Calificaciones' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Califica y descubre' })).toBeTruthy()
    expect(pestanaActiva().textContent).toBe('Calificaciones')

    await usuario.click(within(pestanas()).getByRole('link', { name: 'Comentarios' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Lo que dice la comunidad' })).toBeTruthy()
    expect(pestanaActiva().textContent).toBe('Comentarios')
  })

  it('Favoritos sigue activa en el detalle de receta y en el perfil, con el contador', async () => {
    await comunidadService.alternarFavorito('1')
    renderizarEn('/comunidad/favoritos/recetas/1')

    expect(await within(pestanas()).findByLabelText('1 en favoritos')).toBeTruthy()
    expect(pestanaActiva().textContent).toMatch(/^Favoritos/)
  })
})
