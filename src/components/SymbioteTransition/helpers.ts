import {
  SIM_BLUR_PX,
  SIM_HEIGHT,
  SIM_WIDTH,
  SYMBIOTE_HOLD_END,
  SYMBIOTE_HOLD_START,
  SYMBIOTE_PALETTE,
} from './consts'
import type {
  SymbioteBridge,
  SymbioteDroplet,
  SymbioteTendril,
  TendrilBranch,
} from './types'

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
        attachAt: 0.16 + rand() * 0.64,
        side: rand() > 0.5 ? 1 : -1,
        angleOffset: 0.28 + rand() * 0.66,
        lengthRatio: 0.26 + rand() * 0.38,
        thicknessRatio: 0.42 + rand() * 0.26,
        wavePhase: rand() * Math.PI * 2,
        hasSubBranch: rand() > 0.38,
        subAttachAt: 0.35 + rand() * 0.38,
        subSide: rand() > 0.5 ? 1 : -1,
      })
    }
    return branches
  }

  // Primary upward tendrils from bottom edge (Spectacular Spider-Man style)
  const bottomCount = 26
  for (let i = 0; i < bottomCount; i++) {
    const slot = (i + 0.1 + rand() * 0.8) / bottomCount
    tendrils.push({
      origin: 'bottom',
      startPos: slot * SIM_WIDTH,
      drift: (rand() - 0.5) * 165,
      reach: SIM_HEIGHT * (0.76 + rand() * 0.58),
      baseThickness: 5 + rand() * 6.5,
      waveAmp: 15 + rand() * 28,
      waveFreq: 2.4 + rand() * 2.8,
      wavePhase: rand() * Math.PI * 2,
      pulseFreq: 6 + rand() * 6,
      delay: rand() * 0.16,
      speed: 0.9 + rand() * 0.36,
      branches: makeBranches(2 + Math.floor(rand() * 3)),
    })
  }

  // Downward tendrils from top edge
  const topCount = 20
  for (let i = 0; i < topCount; i++) {
    const slot = (i + 0.1 + rand() * 0.8) / topCount
    tendrils.push({
      origin: 'top',
      startPos: slot * SIM_WIDTH,
      drift: (rand() - 0.5) * 150,
      reach: SIM_HEIGHT * (0.66 + rand() * 0.56),
      baseThickness: 4.8 + rand() * 5.8,
      waveAmp: 13 + rand() * 25,
      waveFreq: 2.2 + rand() * 2.6,
      wavePhase: rand() * Math.PI * 2,
      pulseFreq: 6 + rand() * 6,
      delay: 0.02 + rand() * 0.17,
      speed: 0.9 + rand() * 0.36,
      branches: makeBranches(2 + Math.floor(rand() * 2)),
    })
  }

  // Lateral tendrils for organic side webbing
  const sideCount = 8
  for (let i = 0; i < sideCount; i++) {
    const slot = (i + 0.15 + rand() * 0.7) / sideCount
    const origin = i % 2 === 0 ? 'left' : 'right'
    tendrils.push({
      origin,
      startPos: slot * SIM_HEIGHT,
      drift: (rand() - 0.5) * 90,
      reach: SIM_WIDTH * (0.46 + rand() * 0.38),
      baseThickness: 5 + rand() * 5.2,
      waveAmp: 11 + rand() * 20,
      waveFreq: 2.1 + rand() * 2.2,
      wavePhase: rand() * Math.PI * 2,
      pulseFreq: 5 + rand() * 5,
      delay: 0.04 + rand() * 0.16,
      speed: 0.92 + rand() * 0.32,
      branches: makeBranches(2),
    })
  }

  // Stretchy slime bridges connecting adjacent tendrils
  const bridges: SymbioteBridge[] = []
  for (let i = 0; i < bottomCount - 1; i++) {
    if (rand() > 0.32) {
      bridges.push({
        fromIndex: i,
        toIndex: i + 1,
        fromU: 0.25 + rand() * 0.5,
        toU: 0.25 + rand() * 0.5,
        sag: (rand() - 0.35) * 28,
        thickness: 2.6 + rand() * 3.4,
        appearAt: 0.2 + rand() * 0.3,
      })
    }
  }
  for (let i = 0; i < topCount - 1; i++) {
    if (rand() > 0.38) {
      bridges.push({
        fromIndex: bottomCount + i,
        toIndex: bottomCount + i + 1,
        fromU: 0.22 + rand() * 0.5,
        toU: 0.22 + rand() * 0.5,
        sag: (rand() - 0.65) * 28,
        thickness: 2.4 + rand() * 3.2,
        appearAt: 0.22 + rand() * 0.3,
      })
    }
  }

  // Floating goo splatters (early detail) + coalescing pockets (late full engulf)
  const droplets: SymbioteDroplet[] = []
  for (let i = 0; i < 42; i++) {
    droplets.push({
      x: (0.04 + rand() * 0.92) * SIM_WIDTH,
      y: (0.06 + rand() * 0.88) * SIM_HEIGHT,
      radius: 4 + rand() * 7.5,
      appearAt: 0.1 + rand() * 0.35,
      driftX: (rand() - 0.5) * 34,
      driftY: (rand() - 0.5) * 38,
      isSplatter: true,
    })
  }
  for (let i = 0; i < 36; i++) {
    droplets.push({
      x: (0.05 + rand() * 0.9) * SIM_WIDTH,
      y: (0.07 + rand() * 0.86) * SIM_HEIGHT,
      radius: 15 + rand() * 28,
      appearAt: 0.48 + rand() * 0.32,
      driftX: (rand() - 0.5) * 28,
      driftY: (rand() - 0.5) * 28,
      isSplatter: false,
    })
  }

  return { tendrils, droplets, bridges }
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
  const secondaryWave =
    Math.cos(
      u * tendril.waveFreq * 1.9 * Math.PI -
        tendril.wavePhase * 0.7 +
        wobbleTime * 1.3,
    ) *
    (tendril.waveAmp * 0.22) *
    u
  const driftOffset = tendril.drift * u * u

  if (tendril.origin === 'bottom') {
    return {
      x: tendril.startPos + driftOffset + wave + secondaryWave,
      y: SIM_HEIGHT + 20 - u * length,
    }
  }
  if (tendril.origin === 'top') {
    return {
      x: tendril.startPos + driftOffset + wave + secondaryWave,
      y: -20 + u * length,
    }
  }
  if (tendril.origin === 'left') {
    return {
      x: -20 + u * length,
      y: tendril.startPos + driftOffset + wave + secondaryWave,
    }
  }
  return {
    x: SIM_WIDTH + 20 - u * length,
    y: tendril.startPos + driftOffset + wave + secondaryWave,
  }
}

const drawGooeyStroke = (
  ctx: CanvasRenderingContext2D,
  points: { x: number; y: number }[],
  startWidth: number,
  endWidth: number,
  pulseFreq: number,
  pulsePhase: number,
) => {
  if (points.length < 2) {
    return
  }

  for (let i = 0; i < points.length - 1; i++) {
    const ratio = i / (points.length - 1)
    const baseWidth = startWidth + (endWidth - startWidth) * ratio
    // Organic gooey beads / nodules along each strand
    const nodule = 0.78 + 0.34 * Math.sin(ratio * pulseFreq + pulsePhase)
    ctx.lineWidth = Math.max(2, baseWidth * nodule)
    ctx.beginPath()
    ctx.moveTo(points[i].x, points[i].y)
    ctx.lineTo(points[i + 1].x, points[i + 1].y)
    ctx.stroke()
  }

  // Glossy bulbous droplet tip
  const tip = points[points.length - 1]
  ctx.beginPath()
  ctx.arc(tip.x, tip.y, Math.max(3.6, endWidth * 1.08), 0, Math.PI * 2)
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
  bridges: SymbioteBridge[],
  timeline: number,
) => {
  const coverage = computeCoverageProgress(timeline)
  const wobbleTime = timeline * 6.4

  // 1. Draw all organic goo shapes crisp onto rawCanvas, then blur ONCE onto maskCanvas
  maskCtx.save()
  maskCtx.filter = 'none'
  maskCtx.clearRect(0, 0, SIM_WIDTH, SIM_HEIGHT)

  const isFullCover = coverage >= 0.96

  if (isFullCover) {
    maskCtx.fillStyle = '#000000'
    maskCtx.fillRect(0, 0, SIM_WIDTH, SIM_HEIGHT)
    maskCtx.restore()
  } else {
    rawCtx.clearRect(0, 0, SIM_WIDTH, SIM_HEIGHT)
    rawCtx.fillStyle = '#000000'
    rawCtx.strokeStyle = '#000000'
    rawCtx.lineCap = 'round'
    rawCtx.lineJoin = 'round'

    // Advancing liquid tide along top and bottom borders (late surge)
    const edgeSurge = Math.pow(clamp((coverage - 0.56) / 0.44, 0, 1), 1.65)
    const bottomTide = edgeSurge * (SIM_HEIGHT * 0.62)
    const topTide = edgeSurge * (SIM_HEIGHT * 0.58)

    if (bottomTide > 1) {
      rawCtx.beginPath()
      rawCtx.moveTo(-20, SIM_HEIGHT + 24)
      for (let x = -20; x <= SIM_WIDTH + 20; x += 22) {
        const wave =
          Math.sin(x * 0.025 + wobbleTime) * 20 * (1 - edgeSurge * 0.72) +
          Math.cos(x * 0.06 - wobbleTime * 1.4) * 7
        rawCtx.lineTo(x, SIM_HEIGHT - bottomTide + wave)
      }
      rawCtx.lineTo(SIM_WIDTH + 20, SIM_HEIGHT + 24)
      rawCtx.closePath()
      rawCtx.fill()
    }

    if (topTide > 1) {
      rawCtx.beginPath()
      rawCtx.moveTo(-20, -24)
      for (let x = -20; x <= SIM_WIDTH + 20; x += 22) {
        const wave =
          Math.cos(x * 0.028 - wobbleTime) * 18 * (1 - edgeSurge * 0.72) +
          Math.sin(x * 0.055 + wobbleTime * 1.3) * 6
        rawCtx.lineTo(x, topTide + wave)
      }
      rawCtx.lineTo(SIM_WIDTH + 20, -24)
      rawCtx.closePath()
      rawCtx.fill()
    }

    // Keep tendrils sleek and stringy early on, then swell into viscous sheets
    const swellFactor = 1 + Math.pow(coverage, 4.1) * 5.8
    const tendrilSnapshots: ({ x: number; y: number }[] | null)[] = new Array(
      tendrils.length,
    ).fill(null)

    for (let tIdx = 0; tIdx < tendrils.length; tIdx++) {
      const tendril = tendrils[tIdx]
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
      const segments = 14
      const mainPoints: { x: number; y: number }[] = []

      for (let s = 0; s <= segments; s++) {
        const u = s / segments
        mainPoints.push(getTendrilPoint(tendril, u, currentLength, wobbleTime))
      }
      tendrilSnapshots[tIdx] = mainPoints

      const startW = tendril.baseThickness * swellFactor
      const endW = Math.max(3, tendril.baseThickness * 0.28 * swellFactor)
      drawGooeyStroke(
        rawCtx,
        mainPoints,
        startW,
        endW,
        tendril.pulseFreq,
        tendril.wavePhase - wobbleTime,
      )

      // Draw organic primary & secondary branches
      for (const branch of tendril.branches) {
        if (growth <= branch.attachAt + 0.04) {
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
        const bSegs = 7
        for (let bs = 0; bs <= bSegs; bs++) {
          const bu = bs / bSegs
          const bend =
            Math.sin(bu * Math.PI * 1.55 + branch.wavePhase + wobbleTime) * 12
          const perpX = -Math.sin(angle) * bend
          const perpY = Math.cos(angle) * bend
          bPoints.push({
            x: p0.x + Math.cos(angle) * branchLen * bu + perpX,
            y: p0.y + Math.sin(angle) * branchLen * bu + perpY,
          })
        }

        const bStartW = startW * branch.thicknessRatio
        const bEndW = Math.max(2.4, endW * 0.62)
        drawGooeyStroke(
          rawCtx,
          bPoints,
          bStartW,
          bEndW,
          5.5,
          branch.wavePhase + wobbleTime,
        )

        // Second-order fine gooey twig for extra organic complexity
        if (branch.hasSubBranch && branchProgress > branch.subAttachAt + 0.08) {
          const subProgress = clamp(
            (branchProgress - branch.subAttachAt) / (1 - branch.subAttachAt),
            0,
            1,
          )
          const subIdx = Math.min(
            bSegs - 1,
            Math.floor(branch.subAttachAt * bSegs),
          )
          const sp0 = bPoints[subIdx]
          const spNext = bPoints[subIdx + 1]
          const subBaseAngle = Math.atan2(spNext.y - sp0.y, spNext.x - sp0.x)
          const subAngle = subBaseAngle + branch.subSide * 0.58
          const subLen = branchLen * 0.52 * easeOutQuart(subProgress)

          const sPoints: { x: number; y: number }[] = []
          for (let ss = 0; ss <= 4; ss++) {
            const su = ss / 4
            const sbend = Math.sin(su * Math.PI + wobbleTime) * 5
            sPoints.push({
              x:
                sp0.x +
                Math.cos(subAngle) * subLen * su -
                Math.sin(subAngle) * sbend,
              y:
                sp0.y +
                Math.sin(subAngle) * subLen * su +
                Math.cos(subAngle) * sbend,
            })
          }

          drawGooeyStroke(
            rawCtx,
            sPoints,
            bStartW * 0.58,
            Math.max(2, bEndW * 0.55),
            4,
            branch.wavePhase,
          )
        }
      }
    }

    // Draw stretchy slime bridges webbing between adjacent tendrils
    for (const bridge of bridges) {
      if (coverage < bridge.appearAt) {
        continue
      }
      const fromPts = tendrilSnapshots[bridge.fromIndex]
      const toPts = tendrilSnapshots[bridge.toIndex]
      if (!fromPts || !toPts) {
        continue
      }

      const bridgeProgress = clamp(
        (coverage - bridge.appearAt) / (1 - bridge.appearAt),
        0,
        1,
      )
      const pA = fromPts[Math.floor(bridge.fromU * (fromPts.length - 1))]
      const pB = toPts[Math.floor(bridge.toU * (toPts.length - 1))]
      const midX = (pA.x + pB.x) * 0.5
      const midY =
        (pA.y + pB.y) * 0.5 +
        bridge.sag * Math.sin(wobbleTime * 0.7 + bridge.fromIndex)

      rawCtx.lineWidth = Math.max(
        2,
        bridge.thickness * (0.65 + bridgeProgress * 1.4) * (1 + coverage * 1.1),
      )
      rawCtx.beginPath()
      rawCtx.moveTo(pA.x, pA.y)
      rawCtx.quadraticCurveTo(midX, midY, pB.x, pB.y)
      rawCtx.stroke()
    }

    // Floating goo splatters & coalescing pockets
    for (const drop of droplets) {
      const dropProgress = clamp(
        (coverage - drop.appearAt) / (1 - drop.appearAt),
        0,
        1,
      )
      if (dropProgress <= 0.02) {
        continue
      }
      const scale = drop.isSplatter
        ? Math.sin(clamp(dropProgress, 0, 1) * Math.PI * 0.85) * 1.2 +
          coverage * 0.8
        : easeOutQuart(dropProgress) * (1 + coverage * 1.6)
      const r = drop.radius * scale
      if (r < 2) {
        continue
      }
      const dx = drop.x + drop.driftX * (1 - dropProgress)
      const dy = drop.y + drop.driftY * (1 - dropProgress)
      rawCtx.beginPath()
      rawCtx.arc(dx, dy, r, 0, Math.PI * 2)
      rawCtx.fill()
    }

    // Single-pass Gaussian blur for smooth organic metaball fusion
    maskCtx.filter = `blur(${SIM_BLUR_PX}px)`
    maskCtx.drawImage(rawCtx.canvas, 0, 0)
    maskCtx.restore()
  }

  // 2. Anti-aliased threshold + glossy multi-band liquid cel-shading
  const srcData = maskCtx.getImageData(0, 0, SIM_WIDTH, SIM_HEIGHT).data
  const dstData = outImageData.data

  const [outR, outG, outB] = SYMBIOTE_PALETTE.outline
  const [bodyR, bodyG, bodyB] = SYMBIOTE_PALETTE.body
  const [ripR, ripG, ripB] = SYMBIOTE_PALETTE.innerRipple
  const [midR, midG, midB] = SYMBIOTE_PALETTE.midHighlight
  const [specR, specG, specB] = SYMBIOTE_PALETTE.specHighlight
  const [glintR, glintG, glintB] = SYMBIOTE_PALETTE.wetGlint

  const shiftX = 3
  const shiftY = 3
  const ripplePhase = timeline * 10.5

  for (let y = 0; y < SIM_HEIGHT; y++) {
    const rowOffset = y * SIM_WIDTH
    const prevRowOffset = Math.max(0, y - shiftY) * SIM_WIDTH
    const sinY = Math.sin(y * 0.029 - ripplePhase * 0.55)
    const cosY = Math.cos(y * 0.017 + ripplePhase * 0.35)

    for (let x = 0; x < SIM_WIDTH; x++) {
      const idx = (rowOffset + x) * 4
      const alpha = srcData[idx + 3]

      if (alpha < 104) {
        dstData[idx + 3] = 0
        continue
      }

      // Tight anti-aliased comic outer ink edge (crisp ink look, zero blurry tips)
      if (alpha < 116) {
        const edgeOpacity = Math.round(((alpha - 104) / 12) * 255)
        dstData[idx] = outR
        dstData[idx + 1] = outG
        dstData[idx + 2] = outB
        dstData[idx + 3] = edgeOpacity
        continue
      }

      // Crisp dark ink border band
      if (alpha < 134) {
        dstData[idx] = outR
        dstData[idx + 1] = outG
        dstData[idx + 2] = outB
        dstData[idx + 3] = 255
        continue
      }

      // Directional slope from top-left for glossy wet slime ridges
      const isCanvasEdge = x < SIM_BLUR_PX + shiftX || y < SIM_BLUR_PX + shiftY
      const sampleX = x >= shiftX ? x - shiftX : 0
      const shiftedAlpha = srcData[(prevRowOffset + sampleX) * 4 + 3]
      const slope = isCanvasEdge || isFullCover ? 0 : alpha - shiftedAlpha

      // Thin razor-sharp wet specular glint on slime edges
      if (alpha > 152 && alpha < 194 && slope > 38) {
        dstData[idx] = glintR
        dstData[idx + 1] = glintG
        dstData[idx + 2] = glintB
        dstData[idx + 3] = 255
      } else if (alpha < 218 && slope > 26) {
        dstData[idx] = specR
        dstData[idx + 1] = specG
        dstData[idx + 2] = specB
        dstData[idx + 3] = 255
      } else if (alpha < 238 && slope > 12) {
        dstData[idx] = midR
        dstData[idx + 1] = midG
        dstData[idx + 2] = midB
        dstData[idx + 3] = 255
      } else {
        // Subtle organic liquid oil sheen rippling inside thick symbiote body
        const waveVal =
          Math.sin(x * 0.021 + y * 0.013 + ripplePhase * 0.8 + sinY * 1.6) *
            0.55 +
          Math.cos(x * 0.014 - y * 0.027 - ripplePhase * 0.6 + cosY * 1.4) *
            0.45 +
          Math.sin((x - y * 0.7) * 0.032 + ripplePhase * 1.1) * 0.32

        if (waveVal > 1.02) {
          dstData[idx] = midR
          dstData[idx + 1] = midG
          dstData[idx + 2] = midB
        } else if (waveVal > 0.62) {
          dstData[idx] = ripR
          dstData[idx + 1] = ripG
          dstData[idx + 2] = ripB
        } else {
          dstData[idx] = bodyR
          dstData[idx + 1] = bodyG
          dstData[idx + 2] = bodyB
        }
        dstData[idx + 3] = 255
      }
    }
  }

  outCtx.putImageData(outImageData, 0, 0)
}
