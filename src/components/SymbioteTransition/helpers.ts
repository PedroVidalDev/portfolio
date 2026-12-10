import {
  SIM_BLUR_PX,
  SIM_HEIGHT,
  SIM_WIDTH,
  SYMBIOTE_HOLD_END,
  SYMBIOTE_HOLD_START,
  SYMBIOTE_PALETTE,
} from './consts'
import type { SymbioteDroplet, SymbioteTendril, TendrilBranch } from './types'

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value))

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4)

const createSeededRandom = (seed: number) => {
  let state = seed >>> 0
  return () => {
    state = (1664525 * state + 1013904223) >>> 0
    return state / 4294967296
  }
}

export const createSymbioteField = (seed: number) => {
  const rand = createSeededRandom(seed)
  const tendrils: SymbioteTendril[] = []

  const makeBranches = (count: number): TendrilBranch[] => {
    const branches: TendrilBranch[] = []
    for (let i = 0; i < count; i++) {
      branches.push({
        attachAt: 0.2 + rand() * 0.58,
        side: rand() > 0.5 ? 1 : -1,
        angleOffset: 0.32 + rand() * 0.62,
        lengthRatio: 0.28 + rand() * 0.36,
        thicknessRatio: 0.44 + rand() * 0.24,
        wavePhase: rand() * Math.PI * 2,
      })
    }
    return branches
  }

  // Primary upward tendrils from bottom edge (Spectacular Spider-Man style)
  const bottomCount = 24
  for (let i = 0; i < bottomCount; i++) {
    const slot = (i + 0.12 + rand() * 0.76) / bottomCount
    tendrils.push({
      origin: 'bottom',
      startPos: slot * SIM_WIDTH,
      drift: (rand() - 0.5) * 145,
      reach: SIM_HEIGHT * (0.78 + rand() * 0.55),
      baseThickness: 5.5 + rand() * 6,
      waveAmp: 14 + rand() * 24,
      waveFreq: 2.3 + rand() * 2.6,
      wavePhase: rand() * Math.PI * 2,
      delay: rand() * 0.16,
      speed: 0.92 + rand() * 0.35,
      branches: makeBranches(2 + Math.floor(rand() * 2)),
    })
  }

  // Downward tendrils from top edge
  const topCount = 18
  for (let i = 0; i < topCount; i++) {
    const slot = (i + 0.12 + rand() * 0.76) / topCount
    tendrils.push({
      origin: 'top',
      startPos: slot * SIM_WIDTH,
      drift: (rand() - 0.5) * 135,
      reach: SIM_HEIGHT * (0.68 + rand() * 0.52),
      baseThickness: 5 + rand() * 5.5,
      waveAmp: 12 + rand() * 22,
      waveFreq: 2.1 + rand() * 2.5,
      wavePhase: rand() * Math.PI * 2,
      delay: 0.02 + rand() * 0.16,
      speed: 0.92 + rand() * 0.35,
      branches: makeBranches(2 + Math.floor(rand() * 2)),
    })
  }

  // Lateral tendrils for organic side webbing
  const sideCount = 6
  for (let i = 0; i < sideCount; i++) {
    const slot = (i + 0.18 + rand() * 0.64) / sideCount
    const origin = i % 2 === 0 ? 'left' : 'right'
    tendrils.push({
      origin,
      startPos: slot * SIM_HEIGHT,
      drift: (rand() - 0.5) * 80,
      reach: SIM_WIDTH * (0.48 + rand() * 0.36),
      baseThickness: 5.5 + rand() * 5,
      waveAmp: 10 + rand() * 18,
      waveFreq: 2 + rand() * 2,
      wavePhase: rand() * Math.PI * 2,
      delay: 0.05 + rand() * 0.15,
      speed: 0.95 + rand() * 0.3,
      branches: makeBranches(2),
    })
  }

  // Organic goo pockets that coalesce and later tear open during retraction
  const droplets: SymbioteDroplet[] = []
  for (let i = 0; i < 34; i++) {
    droplets.push({
      x: (0.05 + rand() * 0.9) * SIM_WIDTH,
      y: (0.07 + rand() * 0.86) * SIM_HEIGHT,
      radius: 14 + rand() * 26,
      appearAt: 0.42 + rand() * 0.34,
      driftX: (rand() - 0.5) * 30,
      driftY: (rand() - 0.5) * 30,
    })
  }

  return { tendrils, droplets }
}

const getTendrilPoint = (
  tendril: SymbioteTendril,
  u: number,
  length: number,
  wobbleTime: number,
) => {
  const wave =
    Math.sin(u * tendril.waveFreq * Math.PI + tendril.wavePhase + wobbleTime) *
    tendril.waveAmp *
    Math.sin(u * Math.PI * 0.94)
  const driftOffset = tendril.drift * u * u

  if (tendril.origin === 'bottom') {
    return {
      x: tendril.startPos + driftOffset + wave,
      y: SIM_HEIGHT + 18 - u * length,
    }
  }
  if (tendril.origin === 'top') {
    return {
      x: tendril.startPos + driftOffset + wave,
      y: -18 + u * length,
    }
  }
  if (tendril.origin === 'left') {
    return {
      x: -18 + u * length,
      y: tendril.startPos + driftOffset + wave,
    }
  }
  return {
    x: SIM_WIDTH + 18 - u * length,
    y: tendril.startPos + driftOffset + wave,
  }
}

const drawTaperedStroke = (
  ctx: CanvasRenderingContext2D,
  points: { x: number; y: number }[],
  startWidth: number,
  endWidth: number,
) => {
  if (points.length < 2) {
    return
  }

  for (let i = 0; i < points.length - 1; i++) {
    const ratio = i / (points.length - 1)
    const width = startWidth + (endWidth - startWidth) * ratio
    ctx.lineWidth = Math.max(2.2, width)
    ctx.beginPath()
    ctx.moveTo(points[i].x, points[i].y)
    ctx.lineTo(points[i + 1].x, points[i + 1].y)
    ctx.stroke()
  }

  // Organic bulbous droplet tip
  const tip = points[points.length - 1]
  ctx.beginPath()
  ctx.arc(tip.x, tip.y, Math.max(3.5, endWidth * 0.9), 0, Math.PI * 2)
  ctx.fill()
}

export const computeCoverageProgress = (timeline: number) => {
  if (timeline < SYMBIOTE_HOLD_START) {
    return easeInOutCubic(timeline / SYMBIOTE_HOLD_START)
  }
  if (timeline <= SYMBIOTE_HOLD_END) {
    return 1
  }
  const retractRatio = (timeline - SYMBIOTE_HOLD_END) / (1 - SYMBIOTE_HOLD_END)
  return 1 - easeInOutCubic(retractRatio)
}

export const renderSymbioteFrame = (
  rawCtx: CanvasRenderingContext2D,
  maskCtx: CanvasRenderingContext2D,
  outCtx: CanvasRenderingContext2D,
  outImageData: ImageData,
  tendrils: SymbioteTendril[],
  droplets: SymbioteDroplet[],
  timeline: number,
) => {
  const coverage = computeCoverageProgress(timeline)
  const wobbleTime = timeline * 5.6

  // 1. Draw all organic goo shapes crisp onto rawCanvas, then blur ONCE onto maskCanvas
  maskCtx.save()
  maskCtx.filter = 'none'
  maskCtx.clearRect(0, 0, SIM_WIDTH, SIM_HEIGHT)

  // Guarantee 100% seamless coverage during the brief midpoint hold
  if (coverage >= 0.96) {
    maskCtx.fillStyle = '#000000'
    maskCtx.fillRect(0, 0, SIM_WIDTH, SIM_HEIGHT)
    maskCtx.restore()
  } else {
    rawCtx.clearRect(0, 0, SIM_WIDTH, SIM_HEIGHT)
    rawCtx.fillStyle = '#000000'
    rawCtx.strokeStyle = '#000000'
    rawCtx.lineCap = 'round'
    rawCtx.lineJoin = 'round'

    // Advancing liquid tide along top and bottom borders (kicks in late so tendrils dominate first)
    const edgeSurge = Math.pow(clamp((coverage - 0.52) / 0.48, 0, 1), 1.7)
    const bottomTide = edgeSurge * (SIM_HEIGHT * 0.6)
    const topTide = edgeSurge * (SIM_HEIGHT * 0.56)

    if (bottomTide > 1) {
      rawCtx.beginPath()
      rawCtx.moveTo(-16, SIM_HEIGHT + 20)
      for (let x = -16; x <= SIM_WIDTH + 16; x += 24) {
        const wave =
          Math.sin(x * 0.028 + wobbleTime) * 18 * (1 - edgeSurge * 0.75)
        rawCtx.lineTo(x, SIM_HEIGHT - bottomTide + wave)
      }
      rawCtx.lineTo(SIM_WIDTH + 16, SIM_HEIGHT + 20)
      rawCtx.closePath()
      rawCtx.fill()
    }

    if (topTide > 1) {
      rawCtx.beginPath()
      rawCtx.moveTo(-16, -20)
      for (let x = -16; x <= SIM_WIDTH + 16; x += 24) {
        const wave =
          Math.cos(x * 0.031 - wobbleTime) * 16 * (1 - edgeSurge * 0.75)
        rawCtx.lineTo(x, topTide + wave)
      }
      rawCtx.lineTo(SIM_WIDTH + 16, -20)
      rawCtx.closePath()
      rawCtx.fill()
    }

    // Keep tendrils sleek at first, then swell rapidly right before full engulf
    const swellFactor = 1 + Math.pow(coverage, 4.2) * 5.6

    for (const tendril of tendrils) {
      const localProgress = clamp(
        ((coverage - tendril.delay) / (1 - tendril.delay)) * tendril.speed,
        0,
        1,
      )
      if (localProgress <= 0.01) {
        continue
      }

      const growth = easeOutQuart(localProgress)
      const currentLength = tendril.reach * growth
      const segments = 12
      const mainPoints: { x: number; y: number }[] = []

      for (let s = 0; s <= segments; s++) {
        const u = s / segments
        mainPoints.push(getTendrilPoint(tendril, u, currentLength, wobbleTime))
      }

      const startW = tendril.baseThickness * swellFactor
      const endW = Math.max(3.2, tendril.baseThickness * 0.3 * swellFactor)
      drawTaperedStroke(rawCtx, mainPoints, startW, endW)

      // Draw organic side branches
      for (const branch of tendril.branches) {
        if (growth <= branch.attachAt + 0.05) {
          continue
        }
        const branchProgress = clamp(
          (growth - branch.attachAt) / (1 - branch.attachAt),
          0,
          1,
        )
        const baseIndex = Math.min(
          segments - 1,
          Math.floor(branch.attachAt * segments),
        )
        const p0 = mainPoints[baseIndex]
        const pNext = mainPoints[baseIndex + 1]
        const baseAngle = Math.atan2(pNext.y - p0.y, pNext.x - p0.x)
        const angle = baseAngle + branch.side * branch.angleOffset
        const branchLen =
          tendril.reach * branch.lengthRatio * easeOutQuart(branchProgress)

        const bPoints: { x: number; y: number }[] = []
        const bSegs = 6
        for (let bs = 0; bs <= bSegs; bs++) {
          const bu = bs / bSegs
          const bend =
            Math.sin(bu * Math.PI * 1.45 + branch.wavePhase + wobbleTime) * 10
          const perpX = -Math.sin(angle) * bend
          const perpY = Math.cos(angle) * bend
          bPoints.push({
            x: p0.x + Math.cos(angle) * branchLen * bu + perpX,
            y: p0.y + Math.sin(angle) * branchLen * bu + perpY,
          })
        }

        drawTaperedStroke(
          rawCtx,
          bPoints,
          startW * branch.thicknessRatio,
          Math.max(2.6, endW * 0.65),
        )
      }
    }

    // Coalescing goo pockets to seal the final gaps organically
    for (const drop of droplets) {
      const dropProgress = clamp(
        (coverage - drop.appearAt) / (1 - drop.appearAt),
        0,
        1,
      )
      if (dropProgress <= 0.02) {
        continue
      }
      const r = drop.radius * easeOutQuart(dropProgress) * (1 + coverage * 1.45)
      const dx = drop.x + drop.driftX * (1 - dropProgress)
      const dy = drop.y + drop.driftY * (1 - dropProgress)
      rawCtx.beginPath()
      rawCtx.arc(dx, dy, r, 0, Math.PI * 2)
      rawCtx.fill()
    }

    // Single-pass Gaussian blur for metaball fusion (30x+ faster than per-stroke blur)
    maskCtx.filter = `blur(${SIM_BLUR_PX}px)`
    maskCtx.drawImage(rawCtx.canvas, 0, 0)
    maskCtx.restore()
  }

  // 2. Anti-aliased threshold + cel-shaded directional specular highlight
  const srcData = maskCtx.getImageData(0, 0, SIM_WIDTH, SIM_HEIGHT).data
  const dstData = outImageData.data

  const [outR, outG, outB] = SYMBIOTE_PALETTE.outline
  const [bodyR, bodyG, bodyB] = SYMBIOTE_PALETTE.body
  const [midR, midG, midB] = SYMBIOTE_PALETTE.midHighlight
  const [specR, specG, specB] = SYMBIOTE_PALETTE.specHighlight

  const shiftX = 3
  const shiftY = 3

  for (let y = 0; y < SIM_HEIGHT; y++) {
    const rowOffset = y * SIM_WIDTH
    const prevRowOffset = Math.max(0, y - shiftY) * SIM_WIDTH

    for (let x = 0; x < SIM_WIDTH; x++) {
      const idx = (rowOffset + x) * 4
      const alpha = srcData[idx + 3]

      if (alpha < 94) {
        dstData[idx + 3] = 0
        continue
      }

      // Smooth anti-aliased comic outer edge
      if (alpha < 118) {
        const edgeOpacity = Math.round(((alpha - 94) / 24) * 255)
        dstData[idx] = outR
        dstData[idx + 1] = outG
        dstData[idx + 2] = outB
        dstData[idx + 3] = edgeOpacity
        continue
      }

      // Crisp dark ink border band
      if (alpha < 136) {
        dstData[idx] = outR
        dstData[idx + 1] = outG
        dstData[idx + 2] = outB
        dstData[idx + 3] = 255
        continue
      }

      // Directional slope from top-left for glossy liquid specular streaks
      // Ignore canvas edge blur bleed so full-screen frames stay seamless
      const isCanvasEdge = x < SIM_BLUR_PX + shiftX || y < SIM_BLUR_PX + shiftY
      const sampleX = x >= shiftX ? x - shiftX : 0
      const shiftedAlpha = srcData[(prevRowOffset + sampleX) * 4 + 3]
      const slope = isCanvasEdge ? 0 : alpha - shiftedAlpha

      if (alpha < 216 && slope > 30) {
        dstData[idx] = specR
        dstData[idx + 1] = specG
        dstData[idx + 2] = specB
        dstData[idx + 3] = 255
      } else if (alpha < 236 && slope > 14) {
        dstData[idx] = midR
        dstData[idx + 1] = midG
        dstData[idx + 2] = midB
        dstData[idx + 3] = 255
      } else {
        dstData[idx] = bodyR
        dstData[idx + 1] = bodyG
        dstData[idx + 2] = bodyB
        dstData[idx + 3] = 255
      }
    }
  }

  outCtx.putImageData(outImageData, 0, 0)
}
