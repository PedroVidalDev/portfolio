import styled from 'styled-components'
import type { CornerPosition } from './types'

export const CornerSvg = styled.svg<{
  $corner: CornerPosition
  $size: number
  $opacity: number
}>`
  position: absolute;
  width: ${({ $size }) => `${$size}px`};
  height: ${({ $size }) => `${$size}px`};
  opacity: ${({ $opacity }) => $opacity};
  pointer-events: none;
  z-index: 1;

  ${({ $corner }) => {
    switch ($corner) {
      case 'top-left':
        return 'top: 0; left: 0; transform: none;'
      case 'top-right':
        return 'top: 0; right: 0; transform: scaleX(-1);'
      case 'bottom-left':
        return 'bottom: 0; left: 0; transform: scaleY(-1);'
      case 'bottom-right':
        return 'bottom: 0; right: 0; transform: scale(-1, -1);'
    }
  }}
`
