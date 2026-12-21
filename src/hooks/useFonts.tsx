import { useEffect } from 'react'
import { usePersistentState } from './usePersistentState'

export const FONTS = ['sans', 'serif', 'mono'] as const
export type Font = (typeof FONTS)[number]

export function useFont() {
  const [stored, setFont] = usePersistentState<Font>('font', 'sans')

  // Guards against an invalid value left in localStorage
  const font: Font = FONTS.includes(stored) ? stored : 'sans'

  useEffect(() => {
    document.documentElement.dataset.font = font
  }, [font])

  return { font, setFont }
}