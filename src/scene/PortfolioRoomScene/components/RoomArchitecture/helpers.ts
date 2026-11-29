import * as THREE from 'three'

import { DUST_PARTICLE_COUNT, NIGHT_WINDOW_BUILDINGS } from './consts'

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

  NIGHT_WINDOW_BUILDINGS.forEach(([x, y, w, h]) => {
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

export const createDustPositions = (): Float32Array => {
  const arr = new Float32Array(DUST_PARTICLE_COUNT * 3)
  for (let i = 0; i < DUST_PARTICLE_COUNT; i++) {
    arr[i * 3] = (((i * 37) % 100) / 100) * 8 - 4
    arr[i * 3 + 1] = (((i * 53) % 100) / 100) * 3.4 + 0.3
    arr[i * 3 + 2] = (((i * 71) % 100) / 100) * 6.5 - 3
  }
  return arr
}
