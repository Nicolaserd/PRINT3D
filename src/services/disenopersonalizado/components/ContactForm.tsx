import { useMemo, useState } from 'react'

import { countryDialCodes, termsContent } from '../service/contact.config'
import { initialContactFormData, validateContactForm } from '../service/contactForm.service'
import type { ContactFormData, ContactFormErrors } from '../types'
import { TermsModal } from './TermsModal'
import './ContactForm.scss'

export const ContactForm = () => {
  const [formData, setFormData] = useState<ContactFormData>(initialContactFormData)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [showTerms, setShowTerms] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  const hasErrors = useMemo(() => Object.keys(errors).length > 0, [errors])

  const setField = <K extends keyof ContactFormData>(field: K, value: ContactFormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => {
      if (!prev[field]) {
        return prev
      }

      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validationErrors = validateContactForm(formData)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setSuccessMessage('')
      return
    }

    setErrors({})
    setSuccessMessage('Solicitud enviada correctamente. Pronto te contactaremos para continuar tu diseno.')
    setFormData(initialContactFormData)
  }

  return (
    <>
      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="contact-form__grid contact-form__grid--two">
          <label className="contact-form__field">
            <span>Nombre</span>
            <input
              type="text"
              value={formData.nombre}
              onChange={(event) => setField('nombre', event.target.value)}
              aria-invalid={errors.nombre ? 'true' : 'false'}
              required
            />
            {errors.nombre ? <small>{errors.nombre}</small> : null}
          </label>

          <label className="contact-form__field">
            <span>Apellido</span>
            <input
              type="text"
              value={formData.apellido}
              onChange={(event) => setField('apellido', event.target.value)}
              aria-invalid={errors.apellido ? 'true' : 'false'}
              required
            />
            {errors.apellido ? <small>{errors.apellido}</small> : null}
          </label>
        </div>

        <div className="contact-form__field">
          <span>Telefono</span>
          <div className="contact-form__phone-row">
            <label className="contact-form__phone-part">
              <span className="sr-only">Indicativo pais</span>
              <select
                value={formData.indicativoPais}
                onChange={(event) => setField('indicativoPais', event.target.value)}
                aria-invalid={errors.indicativoPais ? 'true' : 'false'}
                required
              >
                {countryDialCodes.map((country) => (
                  <option key={country.code} value={country.dialCode}>
                    {country.code} {country.dialCode}
                  </option>
                ))}
              </select>
            </label>

            <label className="contact-form__phone-part">
              <span className="sr-only">Numero telefonico</span>
              <input
                type="tel"
                inputMode="numeric"
                placeholder="Numero de telefono"
                value={formData.numeroTelefonico}
                onChange={(event) => setField('numeroTelefonico', event.target.value)}
                aria-invalid={errors.numeroTelefonico ? 'true' : 'false'}
                required
              />
            </label>
          </div>
          {errors.indicativoPais ? <small>{errors.indicativoPais}</small> : null}
          {errors.numeroTelefonico ? <small>{errors.numeroTelefonico}</small> : null}
        </div>

        <label className="contact-form__field">
          <span>Correo electronico</span>
          <input
            type="email"
            value={formData.correoElectronico}
            onChange={(event) => setField('correoElectronico', event.target.value)}
            aria-invalid={errors.correoElectronico ? 'true' : 'false'}
            required
          />
          {errors.correoElectronico ? <small>{errors.correoElectronico}</small> : null}
        </label>

        <label className="contact-form__field">
          <span>Descripcion del diseno</span>
          <textarea
            rows={5}
            value={formData.descripcion}
            onChange={(event) => setField('descripcion', event.target.value)}
            aria-invalid={errors.descripcion ? 'true' : 'false'}
            placeholder="Describe dimensiones, uso esperado, material sugerido y referencias."
            required
          />
          {errors.descripcion ? <small>{errors.descripcion}</small> : null}
        </label>

        <div className="contact-form__terms">
          <label className="contact-form__checkbox">
            <input
              type="checkbox"
              checked={formData.aceptaTerminos}
              onChange={(event) => setField('aceptaTerminos', event.target.checked)}
              aria-invalid={errors.aceptaTerminos ? 'true' : 'false'}
            />
            <span>Acepto terminos y condiciones de tratamiento de datos.</span>
          </label>

          <button type="button" className="contact-form__terms-button" onClick={() => setShowTerms(true)}>
            Ver terminos y condiciones de tratamiento de datos
          </button>
        </div>
        {errors.aceptaTerminos ? <small className="contact-form__error">{errors.aceptaTerminos}</small> : null}

        <button className="contact-form__submit" type="submit">
          Enviar
        </button>

        {successMessage ? <p className="contact-form__success">{successMessage}</p> : null}
        {hasErrors ? (
          <p className="contact-form__error" role="alert">
            Revisa los campos marcados y vuelve a intentar.
          </p>
        ) : null}
      </form>

      <TermsModal content={termsContent} open={showTerms} onClose={() => setShowTerms(false)} />
    </>
  )
}
