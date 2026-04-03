import { render, screen } from '@testing-library/react'

import { homeSections } from '../service/home.config'
import { HeroSection } from './HeroSection'

describe('HeroSection', () => {
  it('renderiza el video local en bucle y sin audio', () => {
    render(<HeroSection section={homeSections.hero} />)

    const video = screen.getByTestId('hero-video') as HTMLVideoElement
    const source = video.querySelector('source')

    expect(video).toHaveAttribute('autoplay')
    expect(video).toHaveAttribute('loop')
    expect(video.muted).toBe(true)
    expect(video).toHaveAttribute('playsinline')
    expect(video).toHaveAttribute('poster', homeSections.hero.posterSrc)
    expect(video).toHaveAttribute('aria-hidden')
    expect(video).toHaveAttribute('tabindex', '-1')

    expect(source).not.toBeNull()
    expect(source).toHaveAttribute('src', homeSections.hero.videoSrc)
    expect(source).toHaveAttribute('type', 'video/mp4')
  })
})
