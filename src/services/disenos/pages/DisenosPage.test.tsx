import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'

import { AppProviders } from '../../../app/providers'
import { appRoutes } from '../../../app/router'

const renderDisenosPage = () => {
  const router = createMemoryRouter(appRoutes, { initialEntries: ['/disenos'] })

  return render(
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>,
  )
}

describe('DisenosPage', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it(
    'filtra disenos por texto de busqueda',
    async () => {
      const user = userEvent.setup()
      renderDisenosPage()

      const searchInput = await screen.findByPlaceholderText(/Ejemplo:/i)
      await user.type(searchInput, 'monitor')

      expect(
        screen.getByRole('heading', { name: /Elevador ergonomico para monitor/i }),
      ).toBeInTheDocument()
      expect(
        screen.queryByRole('heading', { name: /Organizador apilable para cocina/i }),
      ).not.toBeInTheDocument()
    },
    15000,
  )

  it('agregar al carrito incrementa el badge global', async () => {
    const user = userEvent.setup()
    renderDisenosPage()

    const addButtons = await screen.findAllByRole('button', { name: /Agregar al carrito/i })
    const firstButton = addButtons[0]

    if (!firstButton) {
      throw new Error('No se encontro ningun boton de agregar al carrito')
    }

    await user.click(firstButton)
    await user.click(firstButton)

    expect(screen.getByLabelText(/objetos en carrito/i)).toHaveTextContent('2')
  })

  it('el boton de contacto en cards apunta a la ruta de contacto', async () => {
    renderDisenosPage()

    const contactLinks = await screen.findAllByRole('link', { name: /Ir a contacto/i })
    const firstLink = contactLinks[0]

    if (!firstLink) {
      throw new Error('No se encontro ningun enlace de contacto')
    }

    expect(firstLink).toHaveAttribute('href', '/contacto')
  })
})
