import type { ContactFormData, ContactFormErrors } from '../types'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_REGEX = /^[0-9]{6,15}$/
const MIN_DESCRIPTION_LENGTH = 20

export const initialContactFormData: ContactFormData = {
  nombre: '',
  apellido: '',
  indicativoPais: '+57',
  numeroTelefonico: '',
  correoElectronico: '',
  descripcion: '',
  aceptaTerminos: false,
}

export const validateContactForm = (formData: ContactFormData): ContactFormErrors => {
  const errors: ContactFormErrors = {}

  if (!formData.nombre.trim()) {
    errors.nombre = 'El nombre es obligatorio.'
  }

  if (!formData.apellido.trim()) {
    errors.apellido = 'El apellido es obligatorio.'
  }

  if (!formData.indicativoPais.trim()) {
    errors.indicativoPais = 'Selecciona un indicativo de pais.'
  }

  if (!formData.numeroTelefonico.trim()) {
    errors.numeroTelefonico = 'El numero telefonico es obligatorio.'
  } else if (!PHONE_REGEX.test(formData.numeroTelefonico.trim())) {
    errors.numeroTelefonico = 'Ingresa un numero valido (solo digitos).'
  }

  if (!formData.correoElectronico.trim()) {
    errors.correoElectronico = 'El correo electronico es obligatorio.'
  } else if (!EMAIL_REGEX.test(formData.correoElectronico.trim())) {
    errors.correoElectronico = 'Ingresa un correo electronico valido.'
  }

  if (!formData.descripcion.trim()) {
    errors.descripcion = 'La descripcion es obligatoria.'
  } else if (formData.descripcion.trim().length < MIN_DESCRIPTION_LENGTH) {
    errors.descripcion = `La descripcion debe tener minimo ${MIN_DESCRIPTION_LENGTH} caracteres.`
  }

  if (!formData.aceptaTerminos) {
    errors.aceptaTerminos = 'Debes aceptar los terminos y condiciones para continuar.'
  }

  return errors
}
