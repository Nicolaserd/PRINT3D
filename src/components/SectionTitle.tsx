import './SectionTitle.scss'

type SectionTitleProps = {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export const SectionTitle = ({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionTitleProps) => {
  const className = `section-title section-title--${align}`

  return (
    <header className={className}>
      {eyebrow ? <p className="section-title__eyebrow">{eyebrow}</p> : null}
      <h2 className="section-title__heading">{title}</h2>
      {description ? <p className="section-title__description">{description}</p> : null}
    </header>
  )
}
