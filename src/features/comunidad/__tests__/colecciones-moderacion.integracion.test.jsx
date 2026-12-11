// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TOKEN_KEY, USER_KEY } from '@/core/api/axiosClient'
import { AuthProvider } from '@/core/context/AuthContext'
import ComunidadRutas from '@/features/comunidad/routes/ComunidadRutas'
import {
  reiniciarColeccionesLocales,
  reiniciarReportesLocales,
} from '@/features/comunidad/services/comunidadService'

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

const irAPestana = async (usuario, nombre) => {
  const nav = screen.getByRole('navigation', { name: 'Secciones de Comunidad' })
  await usuario.click(within(nav).getByRole('link', { name: new RegExp(`^${nombre}`) }))
}

beforeEach(() => {
  localStorage.setItem(TOKEN_KEY, 'demo-token')
  localStorage.setItem(USER_KEY, JSON.stringify({ name: 'Invitado Sazón', role: 'viewer' }))
  reiniciarColeccionesLocales()
  reiniciarReportesLocales()
})

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.restoreAllMocks()
})

describe('Mis colecciones', () => {
  it('muestra las colecciones del usuario con su mosaico y sus recetas', async () => {
    renderizarEn('/comunidad/colecciones')

    const lista = await screen.findByRole('list', { name: 'Mis colecciones' })
    const almuerzos = within(lista).getByRole('article', { name: 'Almuerzos en familia' })
    expect(within(almuerzos).getByText('3 recetas')).toBeTruthy()
    expect(within(almuerzos).getByRole('link', { name: 'Sopa de lentejas' })).toBeTruthy()
  })

  it('crea una colección nueva desde la receta y aparece en Mis colecciones', async () => {
    const usuario = userEvent.setup()
    renderizarEn('/comunidad/recetas/132')

    await usuario.click(await screen.findByRole('button', { name: 'Guardar en colección' }))
    const dialogo = await screen.findByRole('dialog', { name: 'Brownies de chocolate' })
    expect(within(dialogo).getByText(/ya está aquí/)).toBeTruthy()

    await usuario.click(within(dialogo).getByRole('radio', { name: 'Crear una colección nueva' }))
    await usuario.click(within(dialogo).getByRole('button', { name: 'Guardar en colección' }))
    expect(within(dialogo).getByRole('alert').textContent).toBe('Escribe un nombre para la colección.')

    await usuario.type(within(dialogo).getByLabelText('Nombre de la colección'), 'Postres de domingo')
    await usuario.click(within(dialogo).getByRole('button', { name: 'Guardar en colección' }))
    expect((await within(dialogo).findByRole('status')).textContent).toBe(
      'Receta guardada en «Postres de domingo».',
    )

    await usuario.click(within(dialogo).getByRole('button', { name: 'Listo' }))
    expect(screen.queryByRole('dialog')).toBeNull()

    await irAPestana(usuario, 'Mis colecciones')
    const nueva = await screen.findByRole('article', { name: 'Postres de domingo' })
    expect(within(nueva).getByRole('link', { name: 'Brownies de chocolate' })).toBeTruthy()
  })

  it('el diálogo se cierra con Escape', async () => {
    const usuario = userEvent.setup()
    renderizarEn('/comunidad/recetas/128')

    await usuario.click(await screen.findByRole('button', { name: 'Guardar en colección' }))
    expect(await screen.findByRole('dialog')).toBeTruthy()

    await usuario.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})

describe('Eliminar en Mis colecciones', () => {
  it('quita una receta de la colección sin borrar la colección', async () => {
    const usuario = userEvent.setup()
    renderizarEn('/comunidad/colecciones')

    const almuerzos = await screen.findByRole('article', { name: 'Almuerzos en familia' })
    await usuario.click(
      within(almuerzos).getByRole('button', { name: 'Quitar Sopa de lentejas de Almuerzos en familia' }),
    )

    expect((await screen.findByRole('status')).textContent).toBe(
      'Quitaste «Sopa de lentejas» de «Almuerzos en familia».',
    )
    expect(within(almuerzos).queryByRole('link', { name: 'Sopa de lentejas' })).toBeNull()
    expect(within(almuerzos).getByText('2 recetas')).toBeTruthy()
  })

  it('pide confirmación antes de eliminar la colección', async () => {
    const usuario = userEvent.setup()
    renderizarEn('/comunidad/colecciones')
    await screen.findByRole('article', { name: 'Antojos dulces' })

    await usuario.click(screen.getByRole('button', { name: 'Eliminar colección Antojos dulces' }))
    const dialogo = await screen.findByRole('dialog', { name: 'Eliminar colección' })
    await usuario.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(screen.getByRole('article', { name: 'Antojos dulces' })).toBeTruthy()

    await usuario.click(screen.getByRole('button', { name: 'Eliminar colección Antojos dulces' }))
    await usuario.click(
      within(await screen.findByRole('dialog', { name: 'Eliminar colección' })).getByRole('button', {
        name: 'Eliminar',
      }),
    )

    expect((await screen.findByRole('status')).textContent).toBe('Eliminaste la colección «Antojos dulces».')
    expect(screen.queryByRole('article', { name: 'Antojos dulces' })).toBeNull()
    expect(screen.getByRole('article', { name: 'Almuerzos en familia' })).toBeTruthy()
    expect(dialogo.isConnected).toBe(false)
  })

  it('con teclado el foco no sale del diálogo y vuelve al botón al cerrar', async () => {
    const usuario = userEvent.setup()
    renderizarEn('/comunidad/colecciones')
    const boton = await screen.findByRole('button', { name: 'Eliminar colección Antojos dulces' })

    boton.focus()
    await usuario.keyboard('{Enter}')
    const dialogo = await screen.findByRole('dialog', { name: 'Eliminar colección' })
    expect(document.activeElement).toBe(within(dialogo).getByRole('button', { name: 'Cerrar' }))

    await usuario.tab()
    await usuario.tab()
    expect(document.activeElement).toBe(within(dialogo).getByRole('button', { name: 'Eliminar' }))
    await usuario.tab()
    expect(document.activeElement).toBe(within(dialogo).getByRole('button', { name: 'Cerrar' }))
    await usuario.tab({ shift: true })
    expect(document.activeElement).toBe(within(dialogo).getByRole('button', { name: 'Eliminar' }))

    await usuario.keyboard('{Escape}')
    expect(document.activeElement).toBe(boton)
  })

  it('al eliminar todas las colecciones muestra el estado vacío', async () => {
    const usuario = userEvent.setup()
    renderizarEn('/comunidad/colecciones')
    await screen.findByRole('list', { name: 'Mis colecciones' })

    for (const nombre of ['Almuerzos en familia', 'Antojos dulces']) {
      await usuario.click(screen.getByRole('button', { name: `Eliminar colección ${nombre}` }))
      await usuario.click(
        within(await screen.findByRole('dialog')).getByRole('button', { name: 'Eliminar' }),
      )
      await screen.findByText(`Eliminaste la colección «${nombre}».`)
    }

    expect(await screen.findByText('Todavía no tienes colecciones')).toBeTruthy()
  })
})

describe('Reportes y moderación', () => {
  it('valida el reporte, lo envía y llega pendiente a Moderación', async () => {
    const usuario = userEvent.setup()
    renderizarEn('/comunidad/recetas/128')

    const lista = await screen.findByRole('list', { name: 'Comentarios de la comunidad' })
    await usuario.click(
      within(lista).getByRole('button', { name: 'Reportar comentario: Comentario de Lucía Cárdenas' }),
    )
    const dialogo = await screen.findByRole('dialog', { name: 'Reportar comentario' })

    await usuario.click(within(dialogo).getByRole('button', { name: 'Enviar reporte' }))
    expect(within(dialogo).getByRole('alert').textContent).toBe('Selecciona un motivo.')

    await usuario.selectOptions(within(dialogo).getByLabelText('Motivo'), 'Contenido duplicado')
    await usuario.type(within(dialogo).getByLabelText('Descripción'), 'Está repetido dos veces')
    await usuario.click(within(dialogo).getByRole('button', { name: 'Enviar reporte' }))

    expect(await screen.findByText('Reporte #3 enviado a moderación.')).toBeTruthy()
    expect(screen.queryByRole('dialog')).toBeNull()

    await irAPestana(usuario, 'Moderación')
    const tabla = await screen.findByRole('table')
    const fila = within(tabla).getByText('Contenido duplicado').closest('tr')
    expect(within(fila).getByText('pendiente')).toBeTruthy()
    expect(within(fila).getByText('Pasta Penne Doria con Rodajas Ranchera Zenú')).toBeTruthy()
  })

  it('moderación aprueba o bloquea un reporte pendiente y actualiza el resumen', async () => {
    const usuario = userEvent.setup()
    renderizarEn('/comunidad/moderacion')

    const resumen = await screen.findByRole('list', { name: 'Resumen de reportes' })
    await screen.findByRole('table')
    expect(within(resumen).getByText('Pendientes').previousElementSibling.textContent).toBe('1')

    await usuario.click(screen.getByRole('button', { name: 'Bloquear reporte #1' }))

    expect(await screen.findByText('bloqueado')).toBeTruthy()
    expect(within(resumen).getByText('Pendientes').previousElementSibling.textContent).toBe('0')
    expect(within(resumen).getByText('Bloqueados').previousElementSibling.textContent).toBe('1')
    expect(screen.queryByRole('button', { name: 'Bloquear reporte #1' })).toBeNull()
  })
})
