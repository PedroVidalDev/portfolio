import { useState, type MouseEvent } from 'react'

import { BURST_LIFETIME_MS, SOUND_FX_POOL } from '../consts'
import type { FloatingBurst } from '../types'

export const useImageContainer = () => {
  const [bursts, setBursts] = useState<FloatingBurst[]>([])
  const [fxIndex, setFxIndex] = useState(0)

  const spawnBurstAt = (x: number, y: number) => {
    const chosen = SOUND_FX_POOL[fxIndex % SOUND_FX_POOL.length]
    const id = Date.now() + Math.random()
    const rotation = (fxIndex % 2 === 0 ? -1 : 1) * (8 + (fxIndex % 3) * 4)

    setFxIndex((prev) => prev + 1)
    setBursts((prev) => [
      ...prev.slice(-4),
      {
        id,
        x,
        y,
        text: chosen.text,
        variant: chosen.variant,
        rotation,
      },
    ])

    window.setTimeout(() => {
      setBursts((prev) => prev.filter((item) => item.id !== id))
    }, BURST_LIFETIME_MS)
  }

  const handlePanelClick = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    spawnBurstAt(x, y)
  }

  return {
    bursts,
    spawnBurstAt,
    handlePanelClick,
  }
}
