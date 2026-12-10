import styled, { keyframes } from 'styled-components'

const gentleSway = keyframes`
  0%, 100% {
    transform: rotate(-4deg);
  }
  50% {
    transform: rotate(5deg);
  }
`

export const CornerWebWrap = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  width: 92px;
  height: 92px;
  pointer-events: none;
  opacity: 0.65;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`

export const DanglingThread = styled.div`
  position: absolute;
  top: 0;
  left: 42px;
  z-index: 3;

  width: 24px;
  height: 76px;
  pointer-events: none;

  transform-origin: top center;
  animation: ${gentleSway} 3.8s ease-in-out infinite;
  filter: drop-shadow(1.5px 2px 0 rgba(17, 17, 17, 0.55));

  svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`
