import type { CodeLine, DeployStep } from './types'

export const DESK_LEG_POSITIONS: [number, number][] = [
  [-1.55, -0.45],
  [-1.55, 0.45],
  [1.55, -0.45],
  [1.55, 0.45],
]

export const PC_FAN_Y_OFFSETS = [0.14, -0.02, -0.18]

export const WINDOW_DOT_COLORS = ['#ff5f56', '#ffbd2e', '#27c93f']

export const SPIDER_MAN_CODE_LINES: CodeLine[] = [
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

export const DEPLOY_STEPS: DeployStep[] = [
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
