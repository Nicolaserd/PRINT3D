import { useEffect, useRef } from 'react'

import type { TermsContent } from '../types'
import './TermsModal.scss'

type TermsModalProps = {
  content: TermsContent
  open: boolean
  onClose: () => void
}

export const TermsModal = ({ content, open, onClose }: TermsModalProps) => {
  const headingRef = useRef<HTMLHeadingElement | null>(null)
  const lastFocusedElementRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) {
      return
    }

    lastFocusedElementRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    headingRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      lastFocusedElementRef.current?.focus()
    }
  }, [open, onClose])

  if (!open) {
    return null
  }

  return (
    <div className="terms-modal" role="presentation" onClick={onClose}>
      <div
        className="terms-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="terms-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="terms-modal__header">
          <h2 id="terms-modal-title" ref={headingRef} tabIndex={-1}>
            {content.title}
          </h2>
          <button type="button" className="terms-modal__close" onClick={onClose} aria-label="Cerrar terminos">
            Cerrar
          </button>
        </div>

        <p className="terms-modal__meta">
          Version {content.version} | Actualizado {content.updatedAt}
        </p>

        <div className="terms-modal__content">
          {content.sections.map((section) => (
            <section key={section.id} className="terms-modal__section">
              <h3>{section.heading}</h3>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
