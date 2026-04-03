import { motion } from 'framer-motion'

import type { HomeSectionConfig } from '../types'
import './FinalCtaSection.scss'

type FinalCtaSectionProps = {
  section: HomeSectionConfig
}

export const FinalCtaSection = ({ section }: FinalCtaSectionProps) => {
  return (
    <motion.section
      className="final-cta"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <div className="final-cta__inner">
        <p className="final-cta__eyebrow">{section.eyebrow}</p>
        <h2>{section.title}</h2>
        <p>{section.description}</p>
        <a href="/contacto">Solicitar cotizacion</a>
      </div>
    </motion.section>
  )
}
