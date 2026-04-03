import { motion } from 'framer-motion'

import { SectionTitle } from '../../../components/SectionTitle'
import { ContactForm } from '../components/ContactForm'
import './ContactoPage.scss'

export const ContactoPage = () => {
  return (
    <section className="contacto-page">
      <motion.div
        className="contacto-page__inner"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        <SectionTitle
          eyebrow="Servicio diseno personalizado"
          title="Contacto para diseno personalizado"
          description="Cuentanos lo que necesitas y te enviaremos una propuesta tecnica y comercial ajustada a tu proyecto."
        />

        <ContactForm />
      </motion.div>
    </section>
  )
}
