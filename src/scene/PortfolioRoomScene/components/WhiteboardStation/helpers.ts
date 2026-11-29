import type { StickyNoteSpec, WhiteboardMarker } from './types'

export const getWhiteboardMarkers = (width: number): WhiteboardMarker[] => [
  { x: -width * 0.28, color: '#ff7a1a' },
  { x: -width * 0.14, color: '#7b4dff' },
  { x: 0, color: '#33d1dc' },
]

export const getWhiteboardStickyNotes = (
  halfW: number,
  halfH: number,
): StickyNoteSpec[] => [
  { x: halfW + 0.2, y: halfH * 0.55, rotation: 0.08, color: '#ff7a1a' },
  { x: halfW + 0.22, y: halfH * 0.22, rotation: -0.1, color: '#7b4dff' },
  { x: halfW + 0.19, y: -halfH * 0.1, rotation: 0.05, color: '#33d1dc' },
]
