import { motion } from 'framer-motion'

import type { HomeSectionConfig } from '../types'
import './HeroSection.scss'

type HeroSectionProps = {
  section: HomeSectionConfig
}

export const HeroSection = ({ section }: HeroSectionProps) => {
  const videoSrc =
    section.videoSrc ?? '/Assets/Pagina%20de%20incio/VideoHero/3D_printer_extruding_202603311359.mp4'
  const posterSrc =
    section.posterSrc ?? '/Assets/Pagina%20de%20incio/animacionVideo/ezgif-frame-001.png'

  return (
    <section className="hero-section" id="top">
      <div className="hero-section__media" aria-hidden>
        <video
          className="hero-section__video"
          data-testid="hero-video"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={posterSrc}
          aria-hidden
          tabIndex={-1}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
        <div className="hero-section__overlay hero-section__overlay--primary" />
        <div className="hero-section__overlay hero-section__overlay--vignette" />
      </div>
      <div className="hero-section__content">
        <motion.div
          className="hero-section__inner"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <p className="hero-section__eyebrow">{section.eyebrow}</p>
          <h1>{section.title}</h1>
          <p className="hero-section__description">{section.description}</p>
          <div className="hero-section__actions">
            <a className="hero-section__cta hero-section__cta--primary" href="#catalogo">
              Ver catalogo
            </a>
            <a className="hero-section__cta hero-section__cta--ghost" href="/contacto">
              Pedir diseno
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
