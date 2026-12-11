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

  it('el detalle de receta muestra el contador de favoritos en la pestaña sin marcar ninguna', async () => {
    await comunidadService.alternarFavorito('128')
    renderizarEn('/comunidad/recetas/128')

    expect(await within(pestanas()).findByLabelText('1 en favoritos')).toBeTruthy()
    expect(within(pestanas()).queryByRole('link', { current: 'page' })).toBeNull()
  })

  it('Calificaciones ordena las recetas por promedio y enlaza a su detalle', async () => {
    const usuario = userEvent.setup()
    renderizarEn('/comunidad/calificaciones')

    const ranking = await screen.findByRole('list', { name: 'Recetas mejor valoradas' })
    const nombres = within(ranking)
      .getAllByRole('listitem')
      .map((fila) => within(fila).getAllByRole('link')[0].textContent)
    expect(nombres).toHaveLength(6)
    expect(nombres[0]).toBe('Brownies de chocolate')
    expect(nombres.at(-1)).toBe('Ensalada fresca de atún')

    await usuario.click(within(ranking).getByRole('link', { name: 'Calificar Lasaña casera de pollo' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Lasaña casera de pollo' })).toBeTruthy()
  })

  it('Comentarios muestra los comentarios de todas las recetas con enlace a cada una', async () => {
    const usuario = userEvent.setup()
    renderizarEn('/comunidad/comentarios')

    const lista = await screen.findByRole('list', { name: 'Comentarios de la comunidad' })
    expect(within(lista).getAllByRole('article')).toHaveLength(6)
    expect(screen.queryByRole('button', { name: 'Publicar Valoración' })).toBeNull()

    await usuario.click(within(lista).getByRole('link', { name: 'Arepas de choclo rellenas' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Arepas de choclo rellenas' })).toBeTruthy()
  })
})
