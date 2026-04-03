import { motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'

import {
  buildFrameSequenceUrls,
  clampValue,
  getFrameIndexFromProgress,
} from '../service/frameSequence.service'
import type { ScrollFrameNarrative, ScrollFrameSequenceConfig } from '../types'
import './ScrollFrameSection.scss'

type ScrollFrameSectionProps = {
  config: ScrollFrameSequenceConfig
}

const getNarrativeOpacity = (progress: number, narrative: ScrollFrameNarrative): number => {
  const span = Math.max(narrative.end - narrative.start, 0.01)
  const fadeZone = Math.min(0.1, span * 0.38)

  if (progress < narrative.start - fadeZone || progress > narrative.end + fadeZone) {
    return 0
  }

  if (progress >= narrative.start && progress <= narrative.end) {
    return 1
  }

  if (progress < narrative.start) {
    return clampValue((progress - (narrative.start - fadeZone)) / fadeZone, 0, 1)
  }

  return clampValue(((narrative.end + fadeZone) - progress) / fadeZone, 0, 1)
}

export const ScrollFrameSection = ({ config }: ScrollFrameSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null)
  const [currentFrame, setCurrentFrame] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const frameUrls = useMemo(() => buildFrameSequenceUrls(config), [config])

  useEffect(() => {
    const preloadQueue = frameUrls.map((frameUrl) => {
      const frameImage = new Image()
      frameImage.src = frameUrl
      return frameImage
    })

    return () => {
      preloadQueue.forEach((image) => {
        image.src = ''
      })
    }
  }, [frameUrls])

  useEffect(() => {
    let rafId = 0

    const updateFromScrollPosition = () => {
      const sectionElement = sectionRef.current

      if (sectionElement) {
        const maxScrollableDistance = Math.max(sectionElement.offsetHeight - window.innerHeight, 1)
        const scrollInsideSection = clampValue(window.scrollY - sectionElement.offsetTop, 0, maxScrollableDistance)
        const progress = scrollInsideSection / maxScrollableDistance
        const nextFrame = getFrameIndexFromProgress(progress, frameUrls.length)

        setScrollProgress((prevProgress) =>
          Math.abs(prevProgress - progress) < 0.0004 ? prevProgress : progress,
        )
        setCurrentFrame((prevFrame) => (prevFrame === nextFrame ? prevFrame : nextFrame))
      }

      rafId = requestAnimationFrame(updateFromScrollPosition)
    }

    rafId = requestAnimationFrame(updateFromScrollPosition)

    return () => {
      cancelAnimationFrame(rafId)
    }
  }, [frameUrls.length])

  return (
    <section
      ref={sectionRef}
      className="scroll-frames"
      style={{ minHeight: `${config.scrollScreens * 100}svh` }}
      aria-label="Animacion interactiva por scroll"
    >
      <div className="scroll-frames__sticky">
        <img
          className="scroll-frames__image"
          src={frameUrls[currentFrame]}
          alt="Animacion de impresion 3D controlada por scroll"
        />

        <div className="scroll-frames__overlay" />

        <div className="scroll-frames__narratives">
          {config.narratives.map((narrative) => {
            const opacity = getNarrativeOpacity(scrollProgress, narrative)
            const offset = (1 - opacity) * 20

            return (
              <motion.article
                key={narrative.id}
                className={`scroll-frames__card scroll-frames__card--${narrative.position}`}
                animate={{
                  opacity,
                  y: opacity > 0 ? 0 : offset,
                  scale: 0.96 + opacity * 0.04,
                }}
                transition={{ duration: 0.32, ease: 'easeOut' }}
              >
                <p className="scroll-frames__card-subtitle">{narrative.subtitle}</p>
                <h3>{narrative.title}</h3>
                <p>{narrative.body}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
