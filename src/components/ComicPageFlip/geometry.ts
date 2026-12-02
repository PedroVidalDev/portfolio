export interface Point2D {
  x: number
  y: number
}

export interface FoldFrameGeometry {
  keepClipPath: string
  flapPoints: string
  shadowStripPoints: string
  creaseLine: { x1: number; y1: number; x2: number; y2: number }
  flapGrad: { x1: number; y1: number; x2: number; y2: number }
  underGrad: { x1: number; y1: number; x2: number; y2: number }
  hasFlap: boolean
}

const clipPolygonAgainstHalfPlane = (
  poly: Point2D[],
  nx: number,
  ny: number,
  d: number,
  keepLessOrEqual: boolean,
): Point2D[] => {
  if (poly.length === 0) {
    return []
  }

  const isInside = (p: Point2D) => {
    const val = p.x * nx + p.y * ny - d
    return keepLessOrEqual ? val <= 1e-6 : val >= -1e-6
  }

  const intersect = (a: Point2D, b: Point2D): Point2D => {
    const da = a.x * nx + a.y * ny - d
    const db = b.x * nx + b.y * ny - d
    const denom = da - db
    const t = Math.abs(denom) < 1e-9 ? 0 : da / denom
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
    }
  }

  const result: Point2D[] = []
  let prev = poly[poly.length - 1]
  let prevIn = isInside(prev)

  for (const curr of poly) {
    const currIn = isInside(curr)

    if (currIn) {
      if (!prevIn) {
        result.push(intersect(prev, curr))
      }
      result.push(curr)
    } else if (prevIn) {
      result.push(intersect(prev, curr))
    }

    prev = curr
    prevIn = currIn
  }

  return result
}

const toSvgPoints = (pts: Point2D[]) =>
  pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')

const toCssPolygon = (pts: Point2D[]) =>
  pts.length >= 3
    ? `polygon(${pts.map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`).join(', ')})`
    : 'polygon(0px 0px, 0px 0px, 0px 0px)'

export const computePageFoldFrame = (
  width: number,
  height: number,
  progress: number,
): FoldFrameGeometry => {
  const u = Math.max(0, Math.min(1, progress))

  const rect: Point2D[] = [
    { x: 0, y: 0 },
    { x: width, y: 0 },
    { x: width, y: height },
    { x: 0, y: height },
  ]

  // Angle starts diagonal at bottom-right corner (~38deg) and straightens (~9deg) near left spine
  const alphaStart = 0.66
  const alphaEnd = 0.15
  const alpha = alphaStart + (alphaEnd - alphaStart) * Math.pow(u, 0.82)

  const nx = Math.cos(alpha)
  const ny = Math.sin(alpha)

  const dStart = width * nx + height * ny
  const dEnd = -0.02 * width
  const d = dStart + (dEnd - dStart) * u

  const keptPoly = clipPolygonAgainstHalfPlane(rect, nx, ny, d, true)
  const peeledPoly = clipPolygonAgainstHalfPlane(rect, nx, ny, d, false)

  if (peeledPoly.length < 3) {
    return {
      keepClipPath: 'none',
      flapPoints: '',
      shadowStripPoints: '',
      creaseLine: { x1: 0, y1: 0, x2: 0, y2: 0 },
      flapGrad: { x1: 0, y1: 0, x2: 1, y2: 0 },
      underGrad: { x1: 0, y1: 0, x2: 1, y2: 0 },
      hasFlap: false,
    }
  }

  // Slight curl foreshortening gives a realistic arched-paper look instead of flat origami
  const curlFactor = 0.82 + 0.12 * Math.sin(Math.PI * u)

  let maxDist = 1
  const creaseEndpoints: Point2D[] = []

  for (const pt of peeledPoly) {
    const dist = pt.x * nx + pt.y * ny - d
    if (dist > maxDist) {
      maxDist = dist
    }
    if (Math.abs(dist) < 1.5) {
      creaseEndpoints.push(pt)
    }
  }

  const flapPoly: Point2D[] = peeledPoly.map((pt) => {
    const dist = Math.max(0, pt.x * nx + pt.y * ny - d)
    const shift = (1 + curlFactor) * dist
    return {
      x: pt.x - shift * nx,
      y: pt.y - shift * ny,
    }
  })

  const c1 = creaseEndpoints[0] ?? peeledPoly[0]
  const c2 =
    creaseEndpoints[creaseEndpoints.length - 1] ??
    peeledPoly[peeledPoly.length - 1]

  const midX = (c1.x + c2.x) * 0.5
  const midY = (c1.y + c2.y) * 0.5

  const flapDepth = Math.max(24, (1 + curlFactor) * maxDist)
  const underShadowDepth = Math.min(150, Math.max(46, maxDist * 0.34 + 34))

  const shadowStripPoly = clipPolygonAgainstHalfPlane(
    peeledPoly,
    nx,
    ny,
    d + underShadowDepth,
    true,
  )

  return {
    keepClipPath: toCssPolygon(keptPoly),
    flapPoints: toSvgPoints(flapPoly),
    shadowStripPoints: toSvgPoints(shadowStripPoly),
    creaseLine: {
      x1: c1.x,
      y1: c1.y,
      x2: c2.x,
      y2: c2.y,
    },
    flapGrad: {
      x1: midX,
      y1: midY,
      x2: midX - flapDepth * nx,
      y2: midY - flapDepth * ny,
    },
    underGrad: {
      x1: midX,
      y1: midY,
      x2: midX + underShadowDepth * nx,
      y2: midY + underShadowDepth * ny,
    },
    hasFlap: true,
  }
}
