export interface ContactFormData {
  nombre: string
  apellido: string
  indicativoPais: string
  numeroTelefonico: string
  correoElectronico: string
  descripcion: string
  aceptaTerminos: boolean
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>

export interface CountryDialCode {
  code: string
  country: string
  dialCode: string
  flag?: string
}

export interface TermsSection {
  id: string
  heading: string
  body: string
}

export interface TermsContent {
  title: string
  version: string
  updatedAt: string
  sections: TermsSection[]
}
