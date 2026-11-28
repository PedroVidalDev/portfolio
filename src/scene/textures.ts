import * as THREE from 'three'

export const createCodeScreenTexture = (
  variant: 'left' | 'right',
): { texture: THREE.CanvasTexture; update: (elapsed: number) => void } => {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 320
  const ctx = canvas.getContext('2d')!

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.minFilter = THREE.LinearFilter

  // Left Monitor: Spider-Man themed TypeScript code!
  const spiderManCodeLines = [
    {
      indent: 0,
      tokens: [
        ['import ', '#ff4d6d'],
        ['{ WebShooter, SpiderSense } ', '#e8dbff'],
        ['from ', '#ff4d6d'],
        ['"@queens/peter"', '#33d1dc'],
      ],
    },
    {
      indent: 0,
      tokens: [
        ['const ', '#b78cff'],
        ['hero ', '#e8dbff'],
        ['= ', '#ff4d6d'],
        ['"FriendlyNeighborhoodDev"', '#ffc08d'],
      ],
    },
    {
      indent: 0,
      tokens: [
        ['const ', '#b78cff'],
        ['motto ', '#e8dbff'],
        ['= ', '#ff4d6d'],
        ['"With great code..."', '#9deef2'],
      ],
    },
    { indent: 0, tokens: [['', '#fff']] },
    {
      indent: 0,
      tokens: [
        ['export function ', '#ff4d6d'],
        ['swingThroughNYC', '#33d1dc'],
        ['(threat: boolean) {', '#e8dbff'],
      ],
    },
    {
      indent: 1,
      tokens: [
        ['const ', '#b78cff'],
        ['tingle ', '#e8dbff'],
        ['= ', '#ff4d6d'],
        ['SpiderSense.detect(', '#33d1dc'],
        ['threat', '#ffc08d'],
        [')', '#33d1dc'],
      ],
    },
    {
      indent: 1,
      tokens: [
        ['if ', '#ff4d6d'],
        ['(tingle.level > ', '#e8dbff'],
        ['9000', '#ff7a1a'],
        [') {', '#e8dbff'],
      ],
    },
    {
      indent: 2,
      tokens: [
        ['WebShooter.fire(', '#33d1dc'],
        ['{ tension: ', '#e8dbff'],
        ['"max"', '#9deef2'],
        [' }', '#e8dbff'],
        [')', '#33d1dc'],
      ],
    },
    {
      indent: 2,
      tokens: [
        ['return ', '#ff4d6d'],
        ['"Thwip! Bug caught in web 🕷️"', '#ffc08d'],
      ],
    },
    { indent: 1, tokens: [['}', '#e8dbff']] },
    {
      indent: 1,
      tokens: [
        ['return ', '#ff4d6d'],
        ['{ city: ', '#e8dbff'],
        ['"Queens"', '#9deef2'],
        [', safe: ', '#e8dbff'],
        ['true', '#33d1dc'],
        [' }', '#e8dbff'],
      ],
    },
    { indent: 0, tokens: [['}', '#e8dbff']] },
  ]

  // Right Monitor: Animated Portfolio Deploy Sequence!
  const deploySteps = [
    {
      prefix: '$ ',
      text: 'git push origin main',
      color: '#e8dbff',
      prefixColor: '#ff7a1a',
    },
    {
      prefix: '  ',
      text: 'Enumerating objects: 42, done.',
      color: '#9c9c9c',
      prefixColor: '#9c9c9c',
    },
    {
      prefix: '$ ',
      text: 'npm run build',
      color: '#e8dbff',
      prefixColor: '#ff7a1a',
    },
    {
      prefix: '✓ ',
      text: 'tsc -b typecheck passed (0 errors)',
      color: '#33d1dc',
      prefixColor: '#33d1dc',
    },
    {
      prefix: '✓ ',
      text: 'vite build bundled 715 modules (4.2s)',
      color: '#33d1dc',
      prefixColor: '#33d1dc',
    },
    {
      prefix: '$ ',
      text: 'vercel --prod --yes',
      color: '#e8dbff',
      prefixColor: '#ff7a1a',
    },
    {
      prefix: '→ ',
      text: 'Uploading dist/ to edge network...',
      color: '#b78cff',
      prefixColor: '#b78cff',
    },
    {
      prefix: '→ ',
      text: 'Optimizing 3D room shaders & assets...',
      color: '#b78cff',
      prefixColor: '#b78cff',
    },
    {
      prefix: '✓ ',
      text: 'SSL certificate verified (TLS 1.3)',
      color: '#33d1dc',
      prefixColor: '#33d1dc',
    },
    {
      prefix: '★ ',
      text: 'LIVE: https://pedrovidaldev.com.br',
      color: '#ffc08d',
      prefixColor: '#ff7a1a',
    },
  ]

  let lastDraw = -1

  const drawSpiderWebCorner = () => {
    ctx.save()
    ctx.strokeStyle = 'rgba(255, 77, 109, 0.16)'
    ctx.lineWidth = 1.2
    const cx = canvas.width
    const cy = 28

    // Radial spokes
    for (let i = 0; i <= 5; i++) {
      const angle = Math.PI / 2 + (i * Math.PI) / 10
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.lineTo(cx + Math.cos(angle) * 145, cy + Math.sin(angle) * 145)
      ctx.stroke()
    }

    // Concentric web rings
    ;[34, 66, 98, 130].forEach((r) => {
      ctx.beginPath()
      ctx.arc(cx, cy, r, Math.PI / 2, Math.PI)
      ctx.stroke()
    })
    ctx.restore()
  }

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

    // Top Window Bar
    ctx.fillStyle =
      variant === 'left'
        ? 'rgba(255, 77, 109, 0.16)'
        : 'rgba(123, 77, 255, 0.2)'
    ctx.fillRect(0, 0, canvas.width, 28)

    const dots = ['#ff5f56', '#ffbd2e', '#27c93f']
    dots.forEach((c, idx) => {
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
      drawSpiderWebCorner()

      ctx.font = '13.5px monospace'
      spiderManCodeLines.forEach((line, index) => {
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

      // Blinking cursor
      if (Math.floor(elapsed * 2.5) % 2 === 0) {
        ctx.fillStyle = '#ff4d6d'
        ctx.fillRect(42, 286, 8, 14)
      }

      // Status strip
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
      // Looping animated deployment pipeline sequence (~11s cycle)
      const cycle = elapsed % 11.5
      const visibleCount = Math.min(
        deploySteps.length,
        Math.floor(cycle * 1.15) + 1,
      )

      ctx.font = '13px monospace'
      for (let i = 0; i < visibleCount; i++) {
        const step = deploySteps[i]
        const y = 56 + i * 21
        ctx.fillStyle = step.prefixColor
        ctx.fillText(step.prefix, 18, y)
        ctx.fillStyle = step.color
        ctx.fillText(step.text, 38, y)
      }

      // Animated deploy progress bar at bottom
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

export const createNightWindowTexture = (): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')!

  const sky = ctx.createLinearGradient(0, 0, 0, 512)
  sky.addColorStop(0, '#070418')
  sky.addColorStop(0.55, '#190c3d')
  sky.addColorStop(1, '#2d145c')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, 512, 512)

  const moonGlow = ctx.createRadialGradient(375, 118, 12, 375, 118, 140)
  moonGlow.addColorStop(0, 'rgba(232, 219, 255, 0.9)')
  moonGlow.addColorStop(0.25, 'rgba(183, 140, 255, 0.35)')
  moonGlow.addColorStop(1, 'transparent')
  ctx.fillStyle = moonGlow
  ctx.fillRect(220, 0, 292, 270)

  ctx.fillStyle = '#f2ebff'
  ctx.beginPath()
  ctx.arc(375, 118, 28, 0, Math.PI * 2)
  ctx.fill()

  for (let i = 0; i < 65; i++) {
    const sx = (i * 97) % 512
    const sy = (i * 53) % 280
    const r = (i % 3) * 0.7 + 0.6
    ctx.fillStyle = i % 5 === 0 ? '#9deef2' : '#e8dbff'
    ctx.globalAlpha = 0.4 + (i % 6) * 0.1
    ctx.beginPath()
    ctx.arc(sx, sy, r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1

  const buildings = [
    [0, 320, 75, 192],
    [70, 270, 82, 242],
    [146, 340, 68, 172],
    [208, 245, 92, 267],
    [294, 300, 78, 212],
    [366, 265, 86, 247],
    [445, 315, 70, 197],
  ]

  buildings.forEach(([x, y, w, h]) => {
    ctx.fillStyle = '#090617'
    ctx.fillRect(x, y, w, h)

    for (let wy = y + 14; wy < 495; wy += 22) {
      for (let wx = x + 10; wx < x + w - 12; wx += 18) {
        if ((wx * 13 + wy * 7) % 5 === 0) {
          ctx.fillStyle = (wx + wy) % 4 === 0 ? '#ff7a1a' : '#b78cff'
          ctx.globalAlpha = 0.55
          ctx.fillRect(wx, wy, 7, 10)
        }
      }
    }
    ctx.globalAlpha = 1
  })

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

export const createWoodFloorTexture = (): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')!

  ctx.fillStyle = '#120e1e'
  ctx.fillRect(0, 0, 512, 512)

  const plankHeight = 64
  for (let row = 0; row < 8; row++) {
    const y = row * plankHeight
    ctx.fillStyle = row % 2 === 0 ? '#151024' : '#110d1d'
    ctx.fillRect(0, y, 512, plankHeight - 2)

    ctx.strokeStyle = 'rgba(123, 77, 255, 0.05)'
    ctx.lineWidth = 1
    for (let g = 0; g < 6; g++) {
      ctx.beginPath()
      ctx.moveTo(0, y + 8 + g * 9)
      ctx.lineTo(512, y + 10 + g * 9)
      ctx.stroke()
    }

    ctx.fillStyle = '#07050f'
    ctx.fillRect(0, y + plankHeight - 2, 512, 2)
    const splitX = ((row * 173 + 90) % 420) + 40
    ctx.fillRect(splitX, y, 2, plankHeight)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(4, 4)
  return texture
}
