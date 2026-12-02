import styled from 'styled-components'

export const FlipLayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 16;
  overflow: hidden;
  pointer-events: none;
`

export const FoldSvgOverlay = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: visible;
`
