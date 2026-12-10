import styled, { keyframes } from 'styled-components'

const popBurst = keyframes`
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.35) rotate(-12deg);
  }
  25% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1.12) rotate(4deg);
  }
  75% {
    opacity: 1;
    transform: translate(-50%, -58%) scale(1) rotate(0deg);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -74%) scale(0.88) rotate(6deg);
  }
`

export const ComicArtStage = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;

  width: 100%;
  padding: 14px 26px 26px 14px;

  @media (max-width: 1024px) {
    display: none;
  }
`

export const HeroFrameWrap = styled.div`
  position: relative;
  width: min(100%, 440px, calc(58dvh * 0.8));
`

export const HeroPanelFrame = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 5;
  padding: 9px;

  cursor: crosshair;

  background: ${({ theme }) => theme.COLORS.COMIC_PAPER};
  background-image: radial-gradient(
    ${({ theme }) => theme.COLORS.COMIC_HALFTONE_STRONG} 1px,
    transparent 1px
  );
  background-size: 8px 8px;
  border: 5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 9px 9px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  transform: rotate(1.1deg);

  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    transform: rotate(0.4deg) translate(-2px, -2px);
    box-shadow: 11px 11px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  }
`

export const PhotoViewport = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;

  background: ${({ theme }) => theme.COLORS.COMIC_BADGE_BG};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
`

export const HeroArtImage = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 39%;
  filter: contrast(1.08) saturate(1.12);
  user-select: none;
  pointer-events: none;
`

export const PanelHalftoneOverlay = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;

  background-image: radial-gradient(
    rgba(17, 17, 17, 0.24) 1.15px,
    transparent 1.15px
  );
  background-size: 6px 6px;
  box-shadow: inset 0 0 26px rgba(17, 17, 17, 0.28);
  mask-image: radial-gradient(
    ellipse 62% 58% at 52% 45%,
    rgba(0, 0, 0, 0.08) 38%,
    rgba(0, 0, 0, 1) 100%
  );
  mix-blend-mode: multiply;
  opacity: 0.65;
`

export const ClickHintTag = styled.div`
  position: absolute;
  bottom: 22px;
  right: 10px;
  z-index: 3;

  padding: 5px 10px;
  max-width: 58%;

  background: ${({ theme }) => theme.COLORS.COMIC_YELLOW};
  color: ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT};

  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  line-height: 1.15;
  text-align: right;

  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  pointer-events: none;
`

export const TopBurstAnchor = styled.div`
  position: absolute;
  top: -30px;
  right: -30px;
  z-index: 8;

  @media (max-width: 520px) {
    transform: scale(0.82);
    transform-origin: top right;
  }
`

export const ActionInsetFrame = styled.div`
  position: absolute;
  left: -10px;
  bottom: 0;
  z-index: 8;

  width: clamp(190px, 46%, 245px);

  background: ${({ theme }) => theme.COLORS.COMIC_PANEL};
  border: 4px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 7px 7px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  transform: rotate(-3deg);

  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease;

  &:hover {
    transform: rotate(-1deg) translate(-2px, -3px);
    box-shadow: 9px 9px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  }

  @media (max-width: 1024px) {
    left: 6px;
    bottom: -4px;
  }

  @media (max-width: 520px) {
    width: 78%;
    left: 0;
  }
`

export const ActionCaption = styled.div`
  padding: 5px 10px;

  background: ${({ theme }) => theme.COLORS.COMIC_YELLOW};
  color: ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 16px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  line-height: 1.1;

  border-bottom: 3.5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
`

export const ActionInsetImage = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 2 / 1;
  object-fit: cover;
  object-position: center;
  user-select: none;
`

export const BottomBurstAnchor = styled.div`
  position: absolute;
  right: -46px;
  bottom: -30px;
  z-index: 9;

  @media (max-width: 520px) {
    right: -28px;
    bottom: -24px;
    transform: scale(0.82);
  }
`

export const ClickBurstPop = styled.div`
  position: absolute;
  z-index: 9;
  pointer-events: none;
  animation: ${popBurst} 0.92s cubic-bezier(0.22, 1, 0.36, 1) forwards;
`
