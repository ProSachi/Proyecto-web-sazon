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
    renderizarEn('/comunidad/valoraciones')

    const nombres = within(pestanas())
      .getAllByRole('link')
      .map((enlace) => enlace.textContent)
    expect(nombres).toEqual(['Valoraciones', 'Comentarios', 'Mis colecciones', 'Mis favoritos', 'Moderación'])
  })

  it('/comunidad redirige a Valoraciones y marca su pestaña', async () => {
    renderizarEn('/comunidad')

    expect(await screen.findByRole('heading', { level: 1, name: 'Califica y descubre' })).toBeTruthy()
    expect(pestanaActiva().textContent).toBe('Valoraciones')
  })

  it.each([
    ['Comentarios', 'Lo que dice la comunidad'],
    ['Mis colecciones', 'Mis colecciones'],
    ['Mis favoritos', 'Mis favoritos guardados'],
    ['Moderación', 'Reportes y moderación'],
  ])('la pestaña %s abre su pantalla', async (pestana, titulo) => {
    const usuario = userEvent.setup()
    renderizarEn('/comunidad/valoraciones')

    await usuario.click(within(pestanas()).getByRole('link', { name: new RegExp(`^${pestana}`) }))

    expect(await screen.findByRole('heading', { level: 1, name: titulo })).toBeTruthy()
    expect(pestanaActiva().textContent).toMatch(new RegExp(`^${pestana}`))
  })

  it('el detalle de receta muestra el contador de favoritos en la pestaña sin marcar ninguna', async () => {
    await comunidadService.alternarFavorito('128')
    renderizarEn('/comunidad/recetas/128')

    expect(await within(pestanas()).findByLabelText('1 en mis favoritos')).toBeTruthy()
    expect(within(pestanas()).queryByRole('link', { current: 'page' })).toBeNull()
  })

  it('Valoraciones muestra tarjetas con foto ordenadas por ranking ponderado', async () => {
    const usuario = userEvent.setup()
    renderizarEn('/comunidad/valoraciones')

    const ranking = await screen.findByRole('list', { name: 'Recetas mejor valoradas' })
    const tarjetas = within(ranking).getAllByRole('article')
    expect(tarjetas).toHaveLength(6)
    expect(tarjetas[0].getAttribute('aria-label')).toBe('Lasaña casera de pollo')
    expect(tarjetas.at(-1).getAttribute('aria-label')).toBe('Ensalada fresca de atún')
    expect(within(tarjetas[0]).getByRole('img', { name: 'Lasaña casera de pollo' })).toBeTruthy()
    expect(within(tarjetas[0]).getByText('#1')).toBeTruthy()

    await usuario.click(within(tarjetas[0]).getByRole('link', { name: 'Ver Lasaña casera de pollo' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Lasaña casera de pollo' })).toBeTruthy()
  })

  it('Comentarios muestra los de todas las recetas y se filtran por receta y por foto', async () => {
    const usuario = userEvent.setup()
    renderizarEn('/comunidad/comentarios')

    const lista = await screen.findByRole('list', { name: 'Comentarios de la comunidad' })
    expect(within(lista).getAllByRole('article')).toHaveLength(6)
    expect(screen.queryByRole('button', { name: 'Publicar Valoración' })).toBeNull()

    await usuario.click(screen.getByRole('button', { name: 'Con foto (3)' }))
    expect(within(lista).getAllByRole('article')).toHaveLength(3)

    await usuario.selectOptions(screen.getByLabelText('Filtrando por receta'), 'Lasaña casera de pollo')
    expect(within(lista).getAllByRole('article')).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Recientes (1)' })).toBeTruthy()

    await usuario.click(within(lista).getByRole('link', { name: 'Lasaña casera de pollo' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Lasaña casera de pollo' })).toBeTruthy()
  })
})
