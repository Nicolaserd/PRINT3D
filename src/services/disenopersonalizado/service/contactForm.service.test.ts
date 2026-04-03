import { initialContactFormData, validateContactForm } from './contactForm.service'

describe('contactForm service', () => {
  it('valida campos requeridos y terminos', () => {
    const errors = validateContactForm({
      ...initialContactFormData,
      indicativoPais: '',
    })

    expect(errors.nombre).toMatch(/obligatorio/i)
    expect(errors.apellido).toMatch(/obligatorio/i)
    expect(errors.indicativoPais).toMatch(/indicativo/i)
    expect(errors.numeroTelefonico).toMatch(/obligatorio/i)
    expect(errors.correoElectronico).toMatch(/obligatorio/i)
    expect(errors.descripcion).toMatch(/obligatoria/i)
    expect(errors.aceptaTerminos).toMatch(/debes aceptar/i)
  })

  it('valida formato de correo y telefono', () => {
    const errors = validateContactForm({
      ...initialContactFormData,
      nombre: 'Ana',
      apellido: 'Ruiz',
      indicativoPais: '+57',
      numeroTelefonico: '12abc',
      correoElectronico: 'correo-invalido',
      descripcion: 'Descripcion valida con mas de veinte caracteres.',
      aceptaTerminos: true,
    })

    expect(errors.numeroTelefonico).toMatch(/digitos/i)
    expect(errors.correoElectronico).toMatch(/valido/i)
  })

  it('no retorna errores cuando el formulario es valido', () => {
    const errors = validateContactForm({
      ...initialContactFormData,
      nombre: 'Camila',
      apellido: 'Lopez',
      indicativoPais: '+57',
      numeroTelefonico: '3001234567',
      correoElectronico: 'camila@example.com',
      descripcion: 'Necesito un prototipo funcional para una pieza de escritorio.',
      aceptaTerminos: true,
    })

    expect(errors).toEqual({})
  })
})
