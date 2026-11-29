export type WhiteboardStationProps = {
  isActive: boolean
  isPortrait: boolean
  onFocusStation: () => void
}

export type WhiteboardMarker = {
  x: number
  color: string
}

export type StickyNoteSpec = {
  x: number
  y: number
  rotation: number
  color: string
}
