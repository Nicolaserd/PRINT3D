import { motion } from 'framer-motion'

import { SectionTitle } from '../../../components/SectionTitle'
import type { Category, HomeSectionConfig } from '../types'
import './BenefitsSection.scss'

type BenefitsSectionProps = {
  categories: Category[]
  section: HomeSectionConfig
}

export const BenefitsSection = ({ categories, section }: BenefitsSectionProps) => {
  return (
    <motion.section
      className="benefits-section"
      id="categorias"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <div className="benefits-section__inner">
        <SectionTitle
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
        />

        <ul className="benefits-section__list">
          {categories.map((category) => (
            <li key={category.id} className="benefits-section__item">
              <h3>{category.name}</h3>
              <p>{category.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </motion.section>
  )
}
