import styled, { css } from 'styled-components'

import { STICKER_TONE_CONFIG } from './consts'
import type { StickerSlot, StickerTone } from './types'

const SLOT_POSITIONS: Record<StickerSlot, ReturnType<typeof css>> = {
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

  filter: drop-shadow(4px 5px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW});
  transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1);

  svg,
  img {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
    pointer-events: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

export const SpiderPeekingButton = styled.button`
  ${ART_STICKER_BASE}

  top: -66px;
  left: 16px;
  width: 122px;
  z-index: 9;

  transform: rotate(1.1deg);
  filter: drop-shadow(
    4px 4px 0 ${({ theme }) => theme.COLORS.COMIC_DROP_SHADOW}
  );

  &:hover {
    transform: rotate(-1.5deg) translateY(-4px) scale(1.06);
  }

  &:active {
    transform: rotate(1.1deg) scale(0.96);
  }
`

export const SpiderSenseButton = styled.button`
  ${ART_STICKER_BASE}

  top: 28%;
  left: -24px;
  width: 62px;
  height: 62px;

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

  background: ${({ theme, $tone }) =>
    theme.MODE === 'dark'
      ? $tone === 'red'
        ? theme.COLORS.COMIC_RED
        : $tone === 'purple'
          ? theme.COLORS.COMIC_BADGE_BG
          : STICKER_TONE_CONFIG[$tone].background
      : STICKER_TONE_CONFIG[$tone].background};
  color: ${({ theme, $tone }) =>
    theme.MODE === 'dark'
      ? $tone === 'red'
        ? theme.COLORS.COMIC_ON_DARK
        : $tone === 'purple'
          ? theme.COLORS.COMIC_CYAN
          : STICKER_TONE_CONFIG[$tone].color
      : STICKER_TONE_CONFIG[$tone].color};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT};
  box-shadow:
    0 0 0 3px ${({ theme }) => theme.COLORS.COMIC_BORDER},
    0 0 0 5.5px ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT},
    6px 6px 0 3px ${({ theme }) => theme.COLORS.COMIC_SHADOW};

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
      0 0 0 3px ${({ theme }) => theme.COLORS.COMIC_BORDER},
      0 0 0 5.5px ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT},
      8px 8px 0 3px ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  }

  &:active {
    transform: rotate(var(--sticker-rot)) scale(0.96);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`
