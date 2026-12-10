import styled from 'styled-components'

export const TransitionCanvas = styled.canvas`
  position: fixed;
  top: -2px;
  left: -2px;
  z-index: 9999;

  width: calc(100vw + 4px);
  height: calc(100vh + 4px);
  height: calc(100dvh + 4px);

  pointer-events: all;
  user-select: none;
  display: block;
`
