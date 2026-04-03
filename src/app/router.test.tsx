import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'

import { AppProviders } from './providers'
import { appRoutes } from './router'

const renderRouter = (path: string) => {
  const router = createMemoryRouter(appRoutes, { initialEntries: [path] })
  render(
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>,
  )
}

describe('app router', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('renderiza la home en la ruta raiz', async () => {
    renderRouter('/')
    expect(
      await screen.findByRole('heading', {
        name: /Ideas digitales convertidas en objetos reales/i,
      }),
    ).toBeInTheDocument()
  })

  it('renderiza la pagina de disenos', async () => {
    renderRouter('/disenos')
    expect(
      await screen.findByRole('heading', {
        name: /Disenos 3D por categoria/i,
      }),
    ).toBeInTheDocument()
  })

  it('renderiza la pagina de carrito', async () => {
    renderRouter('/carrito')
    expect(
      await screen.findByRole('heading', {
        name: /Tu carrito de disenos/i,
      }),
    ).toBeInTheDocument()
  })

  it('renderiza la pagina de contacto personalizado', async () => {
    renderRouter('/contacto')
    expect(
      await screen.findByRole('heading', {
        name: /Contacto para diseno personalizado/i,
      }),
    ).toBeInTheDocument()
  })

  it('renderiza la pagina 404 en rutas inexistentes', async () => {
    renderRouter('/ruta-no-existe')
    expect(
      await screen.findByRole('heading', {
        name: /Pagina no encontrada/i,
      }),
    ).toBeInTheDocument()
  })
})
