import styled, { css, keyframes } from 'styled-components'

import { FLIP_DURATION_MS } from './consts'
import type { PageSlotRole } from './types'

const PAGE_SLOT_Z_INDEX: Record<PageSlotRole, number> = {
  hidden: 0,
  active: 5,
  bottom: 11,
  top: 13,
}

const burstFlash = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.45) rotate(-14deg);
  }
  24% {
    opacity: 1;
    transform: scale(1.12) rotate(6deg);
  }
  72% {
    opacity: 1;
    transform: scale(1) rotate(2deg);
  }
  100% {
    opacity: 0;
    transform: scale(0.82) rotate(10deg);
  }
`

export const PortfolioShell = styled.main`
  position: relative;
  display: flex;
  flex-direction: column;

  width: 100%;
  height: 100vh;
  height: 100dvh;

  overflow: hidden;
  background: ${({ theme }) => theme.COLORS.COMIC_PAPER};
`

export const PageBody = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;

  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior-y: contain;
`

export const BookStage = styled.div<{
  $canDrag: boolean
  $isDragging: boolean
}>`
  position: relative;
  flex: 1;
  width: 100%;
  margin-top: 64px;
  height: calc(100dvh - 64px);
  overflow: hidden;
  background: ${({ theme }) => theme.COLORS.COMIC_PAPER};
  touch-action: pan-y;

  ${({ $canDrag, $isDragging }) =>
    !$isDragging &&
    $canDrag &&
    css`
      ${PageBody},
      ${PageBody} > section {
        cursor: grab;
      }

      ${PageBody} > section > * {
        cursor: auto;
      }
    `}

  ${({ $isDragging }) =>
    $isDragging &&
    css`
      cursor: grabbing;
      user-select: none;

      * {
        cursor: grabbing !important;
        user-select: none !important;
      }
    `}
`

export const SpineShadow = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  width: 24px;
  z-index: 25;
  pointer-events: none;

  background: linear-gradient(
    90deg,
    rgba(17, 17, 17, 0.24) 0%,
    rgba(17, 17, 17, 0.08) 10px,
    transparent 24px
  );
`

export const PageSheetSlot = styled.div<{ $role: PageSlotRole }>`
  position: absolute;
  inset: 0;
  z-index: ${({ $role }) => PAGE_SLOT_Z_INDEX[$role]};

  display: flex;
  flex-direction: column;

  width: 100%;
  height: 100%;
  overflow: hidden;

  background: ${({ theme }) => theme.COLORS.COMIC_PAPER};
  visibility: ${({ $role }) => ($role === 'hidden' ? 'hidden' : 'visible')};
  pointer-events: ${({ $role }) => ($role === 'active' ? 'auto' : 'none')};
  will-change: ${({ $role }) => ($role === 'top' ? 'clip-path' : 'auto')};
`

export const CornerPeelButton = styled.button`
  position: absolute;
  right: 0;
  bottom: 62px;
  z-index: 22;

  width: 52px;
  height: 52px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;

  transition:
    width 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    height 0.22s cubic-bezier(0.22, 1, 0.36, 1);

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      135deg,
      rgba(17, 17, 17, 0.45) 48%,
      rgba(17, 17, 17, 0.16) 62%,
      ${({ theme }) => theme.COLORS.COMIC_PEEL_UNDER} 100%
    );
    clip-path: polygon(0 100%, 100% 0, 100% 100%);
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      135deg,
      ${({ theme }) => theme.PAGE_FLIP.PEEL_STOPS[0]} 0%,
      ${({ theme }) => theme.PAGE_FLIP.PEEL_STOPS[1]} 35%,
      ${({ theme }) => theme.PAGE_FLIP.PEEL_STOPS[2]} 68%,
      ${({ theme }) => theme.PAGE_FLIP.PEEL_STOPS[3]} 95%,
      ${({ theme }) => theme.PAGE_FLIP.PEEL_STOPS[4]} 100%
    );
    clip-path: polygon(0 0, 100% 0, 0 100%);
    border-top: 2.5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
    border-left: 2.5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
    filter: drop-shadow(-3px -2px 4px rgba(17, 17, 17, 0.36));
  }

  &:hover {
    width: 84px;
    height: 84px;
  }

  @media (max-width: 720px) {
    display: none;
  }
`

export const PageTurnBar = styled.nav`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  width: 100%;
  padding: 10px clamp(16px, 5vw, 64px);

  background: ${({ theme }) => theme.COLORS.COMIC_PAPER_ALT};
  background-image: radial-gradient(
    ${({ theme }) => theme.COLORS.COMIC_HALFTONE} 1px,
    transparent 1px
  );
  background-size: 10px 10px;
  border-top: 4px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};

  @media (max-width: 720px) {
    padding: 8px 12px;
    gap: 8px;
  }
`

export const TurnButton = styled.button<{ $primary?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  padding: 8px 16px;

  ${({ theme, $primary }) => css`
    background: ${$primary
      ? theme.COLORS.COMIC_YELLOW
      : theme.COLORS.COMIC_PANEL};
    color: ${$primary ? theme.COLORS.COMIC_ON_LIGHT : theme.COLORS.COMIC_INK};

    font-family: ${theme.FONTS.COMIC_DISPLAY};
    font-size: 18px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    line-height: 1;

    border: 3px solid ${theme.COLORS.COMIC_BORDER};
    box-shadow: 3px 3px 0 ${theme.COLORS.COMIC_SHADOW};
    cursor: pointer;

    &:hover:not(:disabled) {
      background: ${$primary
        ? theme.COLORS.COMIC_RED
        : theme.COLORS.COMIC_CYAN};
      color: ${$primary
        ? theme.COLORS.COMIC_ON_DARK
        : theme.COLORS.COMIC_ON_LIGHT};
      transform: translate(-2px, -2px);
      box-shadow: 5px 5px 0 ${theme.COLORS.COMIC_SHADOW};

      svg {
        color: ${$primary
          ? theme.COLORS.COMIC_ON_DARK
          : theme.COLORS.COMIC_ON_LIGHT} !important;
      }
    }

    &:active:not(:disabled) {
      transform: translate(1px, 1px);
      box-shadow: 1px 1px 0 ${theme.COLORS.COMIC_SHADOW};
    }

    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
      box-shadow: 2px 2px 0 ${theme.COLORS.COMIC_SHADOW};
    }

    @media (max-width: 640px) {
      padding: 7px 10px;
      font-size: 15px;
    }
  `}

  transition:
    transform 0.14s ease,
    box-shadow 0.14s ease,
    background-color 0.14s ease,
    color 0.14s ease;
`

export const PageCenterMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;

  @media (max-width: 900px) {
    gap: 8px;
  }

  @media (max-width: 720px) {
    display: none;
  }
`

export const PageDotsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`

export const PageNumberButton = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-width: 30px;
  height: 28px;
  padding: 0 6px;

  ${({ theme, $active }) => css`
    background: ${$active
      ? theme.COLORS.COMIC_PURPLE
      : theme.COLORS.COMIC_PANEL};
    color: ${$active
      ? theme.MODE === 'dark'
        ? theme.COLORS.COMIC_ON_DARK
        : theme.COLORS.COMIC_YELLOW
      : theme.COLORS.COMIC_INK};

    font-family: ${theme.FONTS.COMIC_DISPLAY};
    font-size: 15px;
    letter-spacing: 0.06em;

    border: 2.5px solid ${theme.COLORS.COMIC_BORDER};
    box-shadow: ${$active
      ? `3px 3px 0 ${theme.COLORS.COMIC_SHADOW}`
      : `2px 2px 0 ${theme.COLORS.COMIC_SHADOW}`};
    transform: ${$active ? 'translate(-1px, -1px) rotate(-3deg)' : 'none'};
    cursor: pointer;

    &:hover {
      background: ${theme.COLORS.COMIC_YELLOW};
      color: ${theme.COLORS.COMIC_ON_LIGHT};
    }
  `}

  transition:
    transform 0.12s ease,
    background-color 0.12s ease;
`

export const FlipHint = styled.span`
  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
  opacity: 0.8;

  @media (max-width: 1024px) {
    display: none;
  }
`

export const FlipBurstOverlay = styled.div`
  position: absolute;
  top: 20px;
  right: clamp(20px, 5vw, 64px);
  z-index: 30;
  pointer-events: none;

  animation: ${burstFlash} ${FLIP_DURATION_MS}ms ease-out forwards;
`
