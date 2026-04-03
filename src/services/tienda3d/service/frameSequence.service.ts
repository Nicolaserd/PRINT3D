import type { ScrollFrameSequenceConfig } from '../types'

export const clampValue = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value))

const leftPad = (value: number, length: number): string => String(value).padStart(length, '0')

export const buildFrameSequenceUrls = (config: ScrollFrameSequenceConfig): string[] => {
  return Array.from({ length: config.frameCount }, (_, frameIndex) => {
    const sequenceNumber = leftPad(frameIndex + 1, config.framePad)
    return `${config.basePath}/${config.framePrefix}${sequenceNumber}.${config.extension}`
  })
}

export const getFrameIndexFromProgress = (progress: number, totalFrames: number): number => {
  if (totalFrames <= 1) {
    return 0
  }

  const safeProgress = clampValue(progress, 0, 1)
  return Math.round(safeProgress * (totalFrames - 1))
}
