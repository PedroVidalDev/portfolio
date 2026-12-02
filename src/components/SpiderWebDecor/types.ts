export type CornerPosition =
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'

export interface SpiderWebDecorProps {
  corner?: CornerPosition
  size?: number
  opacity?: number
  color?: string
}
