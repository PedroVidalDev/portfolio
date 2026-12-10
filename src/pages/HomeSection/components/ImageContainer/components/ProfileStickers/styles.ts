import styled, { css } from 'styled-components'

import { STICKER_TONE_CONFIG } from './consts'
import type { StickerSlot, StickerTone } from './types'

const SLOT_POSITIONS: Record<StickerSlot, ReturnType<typeof css>> = {
  'mid-left': css`
    top: 45%;
    left: -32px;
  `,
  'lower-right': css`
    top: 56%;
    right: -26px;
  `,
  'bottom-right': css`
    bottom: -17px;
    right: 18px;
  `,
}

const ART_STICKER_BASE = css`
  position: absolute;
  z-index: 8;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  user-select: none;

  filter: drop-shadow(4px 5px 0 ${({ theme }) => theme.COLORS.COMIC_INK});
  transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1);

  svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

export const ComicTapeStrip = styled.span`
  position: absolute;
  top: -13px;
  left: 34%;
  z-index: 6;

  width: 88px;
  height: 24px;
  pointer-events: none;

  background: repeating-linear-gradient(
    -45deg,
    rgba(255, 212, 59, 0.92) 0 7px,
    rgba(255, 228, 94, 0.92) 7px 14px
  );
  border: 2.5px solid ${({ theme }) => theme.COLORS.COMIC_INK};
  box-shadow: 3px 3px 0 rgba(17, 17, 17, 0.85);
  transform: rotate(-4deg);
`

export const SpiderMaskButton = styled.button`
  ${ART_STICKER_BASE}

  top: -24px;
  left: -26px;
  width: 74px;
  height: 82px;

  transform: rotate(-12deg);

  &:hover {
    transform: rotate(-5deg) scale(1.1) translateY(-2px);
  }

  &:active {
    transform: rotate(-12deg) scale(0.94);
  }
`

export const SpiderSenseButton = styled.button`
  ${ART_STICKER_BASE}

  top: 23%;
  left: -24px;
  width: 60px;
  height: 60px;

  transform: rotate(-14deg);

  &:hover {
    transform: rotate(-6deg) scale(1.12);
  }

  &:active {
    transform: rotate(-14deg) scale(0.94);
  }
`

export const SpiderEmblemButton = styled.button`
  ${ART_STICKER_BASE}

  top: 31%;
  right: -28px;
  width: 68px;
  height: 68px;

  transform: rotate(10deg);

  &:hover {
    transform: rotate(18deg) scale(1.1) translateY(-2px);
  }

  &:active {
    transform: rotate(10deg) scale(0.94);
  }
`

export const DieCutStickerButton = styled.button<{
  $tone: StickerTone
  $slot: StickerSlot
  $rotation: number
}>`
  --sticker-rot: ${({ $rotation }) => `${$rotation}deg`};

  position: absolute;
  z-index: 7;
  display: inline-flex;
  align-items: center;
  gap: 7px;

  padding: 6px 13px;
  border-radius: 999px;
  cursor: pointer;
  user-select: none;

  background: ${({ $tone }) => STICKER_TONE_CONFIG[$tone].background};
  color: ${({ $tone }) => STICKER_TONE_CONFIG[$tone].color};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_INK};
  box-shadow:
    0 0 0 3px ${({ theme }) => theme.COLORS.GRAY_0},
    0 0 0 5.5px ${({ theme }) => theme.COLORS.COMIC_INK},
    6px 6px 0 3px ${({ theme }) => theme.COLORS.COMIC_INK};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 19px;
  letter-spacing: 0.08em;
  line-height: 1;
  text-transform: uppercase;

  transform: rotate(var(--sticker-rot));
  transition:
    transform 0.16s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.16s ease;

  ${({ $slot }) => SLOT_POSITIONS[$slot]}

  &:hover {
    transform: rotate(calc(var(--sticker-rot) + 4deg)) scale(1.08)
      translateY(-2px);
    box-shadow:
      0 0 0 3px ${({ theme }) => theme.COLORS.GRAY_0},
      0 0 0 5.5px ${({ theme }) => theme.COLORS.COMIC_INK},
      8px 8px 0 3px ${({ theme }) => theme.COLORS.COMIC_INK};
  }

  &:active {
    transform: rotate(var(--sticker-rot)) scale(0.96);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`
