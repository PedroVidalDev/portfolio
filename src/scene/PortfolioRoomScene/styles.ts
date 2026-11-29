import styled from 'styled-components'

export const StageRoot = styled.div`
  position: relative;
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  background: #05030e;
  touch-action: none;
`

export const CanvasViewport = styled.div`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  will-change: filter, transform;
  transform-origin: center center;
`

export const SurfaceLayer = styled.div`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 15;
  pointer-events: none;
  overflow: hidden;
`

export const SurfaceRootDiv = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  overflow: hidden;
  pointer-events: none;
`

export const SurfaceOuterDiv = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  transform-style: preserve-3d;
  pointer-events: none;
`

export const SurfaceInnerDiv = styled.div`
  position: absolute;
  pointer-events: none;
  backface-visibility: hidden;
  transform-style: flat;
  contain: layout style;

  & > * button:hover,
  & > * a:hover,
  & > * article:hover,
  & > * div:hover {
    transform: none !important;
    filter: none !important;
  }
`

export const MotionBlurOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 25;
  pointer-events: none;
  opacity: 0;
  will-change: opacity, transform;
  background:
    radial-gradient(
      ellipse at center,
      transparent 48%,
      rgba(123, 77, 255, 0.22) 80%,
      rgba(6, 4, 18, 0.72) 100%
    ),
    repeating-linear-gradient(
      90deg,
      transparent 0px,
      transparent 38px,
      rgba(183, 140, 255, 0.045) 40px,
      transparent 44px
    );
  mix-blend-mode: screen;
`

export const StationRail = styled.aside`
  position: fixed;
  right: 22px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 40;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 14px;

  @media (max-width: 900px) {
    right: 12px;
    top: auto;
    bottom: max(12px, env(safe-area-inset-bottom));
    transform: none;
    flex-direction: row;
    align-items: center;
    left: 12px;
    justify-content: space-around;
    background: rgba(8, 6, 20, 0.88);
    border: 1px solid rgba(183, 140, 255, 0.26);
    backdrop-filter: blur(12px);
    padding: 8px 10px;
    border-radius: 999px;
    gap: 4px;
  }
`

export const RailTrack = styled.div`
  position: absolute;
  right: 5px;
  top: 10px;
  bottom: 10px;
  width: 2px;
  background: rgba(183, 140, 255, 0.18);
  border-radius: 999px;
  overflow: hidden;

  @media (max-width: 900px) {
    display: none;
  }
`

export const RailProgressFill = styled.div`
  width: 100%;
  height: 0%;
  background: linear-gradient(180deg, #7b4dff 0%, #ff7a1a 60%, #33d1dc 100%);
  border-radius: 999px;
  will-change: height;
`

export const RailItem = styled.button<{ $active: boolean; $accent: string }>`
  cursor: pointer;
  background: transparent;
  border: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 0;
  font-family: ${({ theme }) => theme.FONTS.PRIMARY};
  color: ${({ $active }) => ($active ? '#ffffff' : 'rgba(224, 214, 255, 0.5)')};
  transition: color 0.2s ease;

  &:hover {
    color: #ffffff;
  }

  .label {
    font-size: 11px;
    font-weight: ${({ $active }) => ($active ? 700 : 500)};
    letter-spacing: 0.04em;
    text-transform: uppercase;
    text-shadow: 0 2px 10px rgba(4, 3, 13, 0.9);
  }

  .dot {
    width: ${({ $active }) => ($active ? '12px' : '8px')};
    height: ${({ $active }) => ($active ? '12px' : '8px')};
    border-radius: 50%;
    margin-right: ${({ $active }) => ($active ? '0px' : '2px')};
    background: ${({ $active, $accent }) =>
      $active ? $accent : 'rgba(183, 140, 255, 0.45)'};
    box-shadow: ${({ $active, $accent }) =>
      $active ? `0 0 14px ${$accent}` : 'none'};
    transition: all 0.25s ease;
  }

  @media (max-width: 900px) {
    gap: 5px;
    padding: 4px 6px;

    .label {
      font-size: 9.5px;
      letter-spacing: 0.02em;
    }

    .dot {
      width: ${({ $active }) => ($active ? '9px' : '7px')};
      height: ${({ $active }) => ($active ? '9px' : '7px')};
      margin-right: 0;
    }
  }
`
