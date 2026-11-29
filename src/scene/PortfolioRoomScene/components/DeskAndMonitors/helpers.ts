import * as THREE from 'three'

import {
  DEPLOY_STEPS,
  SPIDER_MAN_CODE_LINES,
  WINDOW_DOT_COLORS,
} from './consts'
import type { CodeScreenTextureHandle, CodeScreenVariant } from './types'

const drawSpiderWebCorner = (
  ctx: CanvasRenderingContext2D,
  canvasWidth: number,
) => {
  ctx.save()
  ctx.strokeStyle = 'rgba(255, 77, 109, 0.16)'
  ctx.lineWidth = 1.2
  const cx = canvasWidth
  const cy = 28

  for (let i = 0; i <= 5; i++) {
    const angle = Math.PI / 2 + (i * Math.PI) / 10
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    ctx.lineTo(cx + Math.cos(angle) * 145, cy + Math.sin(angle) * 145)
    ctx.stroke()
  }

  ;[34, 66, 98, 130].forEach((r) => {
    ctx.beginPath()
    ctx.arc(cx, cy, r, Math.PI / 2, Math.PI)
    ctx.stroke()
  })
  ctx.restore()
}

export const createCodeScreenTexture = (
  variant: CodeScreenVariant,
): CodeScreenTextureHandle => {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 320
  const ctx = canvas.getContext('2d')!

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.minFilter = THREE.LinearFilter

  let lastDraw = -1

  const update = (elapsed: number) => {
    if (elapsed - lastDraw < 0.08) return
    lastDraw = elapsed

    const bgGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
    if (variant === 'left') {
      bgGrad.addColorStop(0, '#0d0718')
      bgGrad.addColorStop(1, '#1c0926')
    } else {
      bgGrad.addColorStop(0, '#070918')
      bgGrad.addColorStop(1, '#120b2a')
    }
    ctx.fillStyle = bgGrad
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    ctx.fillStyle =
      variant === 'left'
        ? 'rgba(255, 77, 109, 0.16)'
        : 'rgba(123, 77, 255, 0.2)'
    ctx.fillRect(0, 0, canvas.width, 28)

    WINDOW_DOT_COLORS.forEach((c, idx) => {
      ctx.fillStyle = c
      ctx.beginPath()
      ctx.arc(16 + idx * 16, 14, 4.5, 0, Math.PI * 2)
      ctx.fill()
    })

    ctx.fillStyle = '#e8dbff'
    ctx.font = '600 11px monospace'
    ctx.fillText(
      variant === 'left'
        ? 'spiderSense.ts — DailyBugle Workspace'
        : 'deploy-portfolio — production pipeline',
      74,
      18,
    )

    if (variant === 'left') {
      drawSpiderWebCorner(ctx, canvas.width)

      ctx.font = '13.5px monospace'
      SPIDER_MAN_CODE_LINES.forEach((line, index) => {
        const y = 56 + index * 20
        ctx.fillStyle = 'rgba(255, 77, 109, 0.36)'
        ctx.fillText(String(index + 1).padStart(2, '0'), 14, y)

        let x = 42 + line.indent * 16
        line.tokens.forEach(([text, color]) => {
          ctx.fillStyle = color
          ctx.fillText(text, x, y)
          x += ctx.measureText(text).width
        })
      })

      if (Math.floor(elapsed * 2.5) % 2 === 0) {
        ctx.fillStyle = '#ff4d6d'
        ctx.fillRect(42, 286, 8, 14)
      }

      ctx.fillStyle = 'rgba(255, 77, 109, 0.16)'
      ctx.fillRect(14, canvas.height - 32, canvas.width - 28, 22)
      ctx.fillStyle = '#ffd1dc'
      ctx.font = '600 11px monospace'
      ctx.fillText(
        'SPIDER-SENSE: ACTIVE   •   WEB FLUID: 98%   •   NYC',
        26,
        canvas.height - 17,
      )
    } else {
      const cycle = elapsed % 11.5
      const visibleCount = Math.min(
        DEPLOY_STEPS.length,
        Math.floor(cycle * 1.15) + 1,
      )

      ctx.font = '13px monospace'
      for (let i = 0; i < visibleCount; i++) {
        const step = DEPLOY_STEPS[i]
        const y = 56 + i * 21
        ctx.fillStyle = step.prefixColor
        ctx.fillText(step.prefix, 18, y)
        ctx.fillStyle = step.color
        ctx.fillText(step.text, 38, y)
      }

      const progress = Math.min(1, cycle / 8.8)
      const barW = canvas.width - 44
      const barY = canvas.height - 42

      ctx.fillStyle = 'rgba(183, 140, 255, 0.14)'
      ctx.fillRect(22, barY, barW, 12)

      const fillGrad = ctx.createLinearGradient(22, 0, 22 + barW, 0)
      fillGrad.addColorStop(0, '#7b4dff')
      fillGrad.addColorStop(0.6, '#ff7a1a')
      fillGrad.addColorStop(1, '#33d1dc')
      ctx.fillStyle = fillGrad
      ctx.fillRect(22, barY, barW * progress, 12)

      ctx.fillStyle = progress >= 1 ? '#33d1dc' : '#e8dbff'
      ctx.font = '600 11.5px monospace'
      const pct = Math.round(progress * 100)
      ctx.fillText(
        progress >= 1
          ? 'DEPLOY COMPLETE [100%] • READY IN PRODUCTION'
          : `DEPLOYING PORTFOLIO... [${pct}%]`,
        22,
        barY + 28,
      )
    }

    texture.needsUpdate = true
  }

  update(0)
  return { texture, update }
}
