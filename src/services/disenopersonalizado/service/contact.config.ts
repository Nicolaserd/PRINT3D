import type { CountryDialCode, TermsContent } from '../types'

export const countryDialCodes: CountryDialCode[] = [
  { code: 'CO', country: 'Colombia', dialCode: '+57', flag: 'CO' },
  { code: 'MX', country: 'Mexico', dialCode: '+52', flag: 'MX' },
  { code: 'US', country: 'Estados Unidos', dialCode: '+1', flag: 'US' },
  { code: 'ES', country: 'Espana', dialCode: '+34', flag: 'ES' },
  { code: 'AR', country: 'Argentina', dialCode: '+54', flag: 'AR' },
  { code: 'CL', country: 'Chile', dialCode: '+56', flag: 'CL' },
  { code: 'PE', country: 'Peru', dialCode: '+51', flag: 'PE' },
]

export const termsContent: TermsContent = {
  title: 'Terminos y condiciones de tratamiento de datos',
  version: '1.0',
  updatedAt: '2026-04-01',
  sections: [
    {
      id: 'finalidad',
      heading: 'Finalidad',
      body: 'Tus datos se usan para responder tu solicitud de diseno personalizado, enviarte informacion comercial relacionada y preparar la cotizacion correspondiente.',
    },
    {
      id: 'almacenamiento',
      heading: 'Almacenamiento',
      body: 'La informacion se conserva por el tiempo necesario para gestionar la solicitud o por el plazo legal aplicable. No se comparte con terceros no autorizados.',
    },
    {
      id: 'derechos',
      heading: 'Derechos del titular',
      body: 'Puedes solicitar acceso, correccion o eliminacion de tus datos, asi como revocar la autorizacion de tratamiento mediante los canales de contacto oficiales.',
    },
  ],
}
