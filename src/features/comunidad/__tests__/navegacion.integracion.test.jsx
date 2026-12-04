// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TOKEN_KEY, USER_KEY } from '@/core/api/axiosClient'
import { AuthProvider } from '@/core/context/AuthContext'
import ComunidadRutas from '@/features/comunidad/routes/ComunidadRutas'
import { reiniciarFavoritosLocales } from '@/features/comunidad/services/comunidadService'
import { construirMiga } from '@/features/comunidad/utils/construirMiga'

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

const miga = () => screen.getByRole('navigation', { name: 'Miga de pan de Comunidad' })

const pasosDeMiga = () => [...miga().querySelectorAll('[data-paso]')].map((paso) => paso.textContent)

const selectorTabla = () => miga().querySelector('summary')

async function irATabla(usuario, tablaActual, destino) {
  expect(selectorTabla().textContent).toBe(tablaActual)
  await usuario.click(selectorTabla())
  const tablas = within(miga()).getByRole('list', { name: 'Tablas de Comunidad' })
  await usuario.click(within(tablas).getByRole('link', { name: destino }))
}

beforeEach(() => {
  localStorage.setItem(TOKEN_KEY, 'demo-token')
  localStorage.setItem(USER_KEY, JSON.stringify({ name: 'Invitado Sazón', role: 'viewer' }))
  reiniciarFavoritosLocales()
})

afterEach(() => {
  cleanup()
  localStorage.clear()
})

describe('construirMiga', () => {
  it('arma los pasos de cada tabla y sus subpantallas', () => {
    expect(construirMiga('/comunidad/calificaciones').map((paso) => paso.etiqueta)).toEqual([
      'Comunidad',
      'Calificaciones',
    ])
    expect(construirMiga('/comunidad/favoritos/perfil').map((paso) => paso.ruta)).toEqual([
      '/comunidad',
      '/comunidad/favoritos',
      '/comunidad/favoritos/perfil',
    ])
    expect(construirMiga('/comunidad/favoritos/recetas/999').at(-1).etiqueta).toBe('Receta no encontrada')
  })
})

describe('Navegación de Comunidad por tablas', () => {
  it('/comunidad redirige a Favoritos y la miga marca la pantalla actual', async () => {
    renderizarEn('/comunidad')

    expect(await screen.findByRole('heading', { level: 1, name: 'Tus recetas favoritas' })).toBeTruthy()
    expect(pasosDeMiga()).toEqual(['Favoritos'])
    expect(selectorTabla().getAttribute('aria-current')).toBe('page')
  })

  it('el menú de la miga lleva a Calificaciones y Comentarios sin mostrar nombres de integrantes', async () => {
    const usuario = userEvent.setup()
    renderizarEn('/comunidad/favoritos')

    await irATabla(usuario, 'Favoritos', 'Calificaciones')
    expect(await screen.findByRole('heading', { level: 1, name: 'Califica y descubre' })).toBeTruthy()
    expect(pasosDeMiga()).toEqual(['Calificaciones'])

    await irATabla(usuario, 'Calificaciones', 'Comentarios')
    expect(await screen.findByRole('heading', { level: 1, name: 'Lo que dice la comunidad' })).toBeTruthy()
    expect(pasosDeMiga()).toEqual(['Comentarios'])
  })

  it('la miga de una receta permite volver a Favoritos', async () => {
    const usuario = userEvent.setup()
    renderizarEn('/comunidad/favoritos/recetas/1')

    expect(pasosDeMiga()).toEqual(['Favoritos', 'Pasta Penne Doria con Rodajas Ranchera Zenú'])

    await irATabla(usuario, 'Favoritos', 'Favoritos')
    expect(await screen.findByRole('heading', { level: 1, name: 'Tus recetas favoritas' })).toBeTruthy()
  })

  it('la miga se coloca junto a Inicio cuando existe el espacio del layout', async () => {
    const espacio = document.createElement('span')
    espacio.id = 'sazon-miga-modulo'
    document.body.append(espacio)

    renderizarEn('/comunidad/favoritos/perfil')

    expect(await screen.findByRole('heading', { level: 2, name: 'Mis favoritos' })).toBeTruthy()
    expect(espacio.contains(miga())).toBe(true)
    expect(pasosDeMiga()).toEqual(['Favoritos', 'Mi perfil'])
    espacio.remove()
  })
})
