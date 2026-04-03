import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'

import { AppProviders } from '../../../app/providers'
import { appRoutes } from '../../../app/router'

const renderContactoPage = () => {
  const router = createMemoryRouter(appRoutes, { initialEntries: ['/contacto'] })

  return render(
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>,
  )
}

describe('ContactoPage', () => {
  it(
    'renderiza formulario completo y boton de terminos',
    async () => {
      renderContactoPage()

    expect(
      await screen.findByRole('heading', {
        name: /Contacto para diseno personalizado/i,
      }),
    ).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: /^Nombre$/i })).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: /^Apellido$/i })).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: /^Indicativo pais$/i })).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: /^Numero telefonico$/i })).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: /^Correo electronico$/i })).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: /^Descripcion del diseno$/i })).toBeInTheDocument()
    expect(
      screen.getByRole('button', {
        name: /Ver terminos y condiciones de tratamiento de datos/i,
      }),
    ).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /Enviar/i })).toBeInTheDocument()
    },
    15000,
  )

  it(
    'muestra error cuando no se aceptan terminos y hay campos vacios',
    async () => {
      const user = userEvent.setup()
      renderContactoPage()

    await user.click(screen.getByRole('button', { name: /Enviar/i }))

    expect(screen.getByText(/Debes aceptar los terminos y condiciones/i)).toBeInTheDocument()
      expect(screen.getByText(/El nombre es obligatorio/i)).toBeInTheDocument()
      expect(screen.getByRole('alert')).toHaveTextContent(/Revisa los campos marcados/i)
    },
    15000,
  )

  it(
    'valida correo invalido',
    async () => {
      const user = userEvent.setup()
      renderContactoPage()

    await user.type(screen.getByRole('textbox', { name: /^Nombre$/i }), 'Sara')
    await user.type(screen.getByRole('textbox', { name: /^Apellido$/i }), 'Suarez')
    await user.type(screen.getByRole('textbox', { name: /^Numero telefonico$/i }), '3001234567')
    await user.type(screen.getByRole('textbox', { name: /^Correo electronico$/i }), 'correo-invalido')
    await user.type(screen.getByRole('textbox', { name: /^Descripcion del diseno$/i }), 'Pieza valida para test.')
    await user.click(screen.getByRole('checkbox', { name: /Acepto terminos/i }))
    await user.click(screen.getByRole('button', { name: /Enviar/i }))

      expect(await screen.findByText(/correo electronico valido/i)).toBeInTheDocument()
    },
    15000,
  )

  it(
    'permite abrir y cerrar modal de terminos con Escape',
    async () => {
      const user = userEvent.setup()
      renderContactoPage()

    await user.click(
      screen.getByRole('button', {
        name: /Ver terminos y condiciones de tratamiento de datos/i,
      }),
    )

    expect(
      screen.getByRole('dialog', {
        name: /Terminos y condiciones de tratamiento de datos/i,
      }),
    ).toBeInTheDocument()

    await user.keyboard('{Escape}')

      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    },
    15000,
  )

  it(
    'muestra mensaje de exito con envio valido',
    async () => {
      const user = userEvent.setup()
      renderContactoPage()

    await user.type(screen.getByRole('textbox', { name: /^Nombre$/i }), 'Andres')
    await user.type(screen.getByRole('textbox', { name: /^Apellido$/i }), 'Castro')
    await user.type(screen.getByRole('textbox', { name: /^Numero telefonico$/i }), '3207654321')
    await user.type(screen.getByRole('textbox', { name: /^Correo electronico$/i }), 'andres@example.com')
    await user.type(screen.getByRole('textbox', { name: /^Descripcion del diseno$/i }), 'Soporte modular para test.')
    await user.click(screen.getByRole('checkbox', { name: /Acepto terminos/i }))
    await user.click(screen.getByRole('button', { name: /Enviar/i }))

      expect(await screen.findByText(/Solicitud enviada correctamente/i)).toBeInTheDocument()
    },
    15000,
  )
})
