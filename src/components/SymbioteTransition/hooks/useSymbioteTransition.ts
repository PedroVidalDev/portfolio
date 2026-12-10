import { useEffect, useRef } from 'react'

import {
  SIM_BLEED_PX,
  SIM_HEIGHT,
  SIM_WIDTH,
  SYMBIOTE_DURATION_MS,
  SYMBIOTE_MIDPOINT_RATIO,
} from '../consts'
import { createSymbioteField, renderSymbioteFrame } from '../helpers'
import type { SymbioteTransitionProps } from '../types'

export const useSymbioteTransition = ({
  active,
  onMidpoint,
  onComplete,
}: SymbioteTransitionProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const onMidpointRef = useRef(onMidpoint)
  const onCompleteRef = useRef(onComplete)

  onMidpointRef.current = onMidpoint
  onCompleteRef.current = onComplete

  useEffect(() => {
    if (!active) {
      return
    }

    const canvas = canvasRef.current
    if (!canvas) {
      onMidpointRef.current()
      onCompleteRef.current()
      return
    }

    const displayCtx = canvas.getContext('2d')
    if (!displayCtx) {
      onMidpointRef.current()
      onCompleteRef.current()
      return
    }

    const rawCanvas = document.createElement('canvas')
    rawCanvas.width = SIM_WIDTH
    rawCanvas.height = SIM_HEIGHT
    const rawCtx = rawCanvas.getContext('2d')

    const maskCanvas = document.createElement('canvas')
    maskCanvas.width = SIM_WIDTH
    maskCanvas.height = SIM_HEIGHT
    const maskCtx = maskCanvas.getContext('2d', { willReadFrequently: true })

    const outCanvas = document.createElement('canvas')
    outCanvas.width = SIM_WIDTH
    outCanvas.height = SIM_HEIGHT
    const outCtx = outCanvas.getContext('2d')

    if (!rawCtx || !maskCtx || !outCtx) {
      onMidpointRef.current()
      onCompleteRef.current()
      return
    }

    const outImageData = outCtx.createImageData(SIM_WIDTH, SIM_HEIGHT)
    const { tendrils, droplets, bridges } = createSymbioteField(Date.now())

    const syncDisplaySize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(window.innerWidth * dpr)
      canvas.height = Math.round(window.innerHeight * dpr)
    }

    syncDisplaySize()
    window.addEventListener('resize', syncDisplaySize)

    let rafId = 0
    let startTime = 0
    let midpointFired = false

    const tick = (now: number) => {
      if (!startTime) {
        startTime = now
      }

      const elapsed = now - startTime
      const timeline = Math.min(1, elapsed / SYMBIOTE_DURATION_MS)

      renderSymbioteFrame(
        rawCtx,
        maskCtx,
        outCtx,
        outImageData,
        tendrils,
        droplets,
        bridges,
        timeline,
      )

      displayCtx.clearRect(0, 0, canvas.width, canvas.height)
      displayCtx.imageSmoothingEnabled = true
      displayCtx.drawImage(
        outCanvas,
        SIM_BLEED_PX,
        SIM_BLEED_PX,
        SIM_WIDTH - SIM_BLEED_PX * 2,
        SIM_HEIGHT - SIM_BLEED_PX * 2,
        0,
        0,
        canvas.width,
        canvas.height,
      )

      if (!midpointFired && timeline >= SYMBIOTE_MIDPOINT_RATIO) {
        midpointFired = true
        onMidpointRef.current()
      }

      if (timeline < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        displayCtx.clearRect(0, 0, canvas.width, canvas.height)
        onCompleteRef.current()
      }
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', syncDisplaySize)
    }
  }, [active])

  return { canvasRef }
}
