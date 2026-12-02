import styled, { css } from 'styled-components'

type StatTone = 'yellow' | 'cyan' | 'purple'

const TONE_STYLES: Record<
  StatTone,
  { bg: string; valueColor: string; labelColor: string; tagBg: string }
> = {
  yellow: {
    bg: '#ffd43b',
    valueColor: '#111111',
    labelColor: '#111111',
    tagBg: '#ff3b30',
  },
  cyan: {
    bg: '#00c2ff',
    valueColor: '#ffffff',
    labelColor: '#111111',
    tagBg: '#111111',
  },
  purple: {
    bg: '#7b4dff',
    valueColor: '#ffe45e',
    labelColor: '#ffffff',
    tagBg: '#ff3b30',
  },
}

export const GitOverviewContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  width: 100%;

  @media (max-width: 540px) {
    gap: 10px;
  }
`

export const StatTag = styled.span`
  position: absolute;
  top: -11px;
  left: 10px;

  padding: 2px 7px;

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 13px;
  letter-spacing: 0.08em;
  line-height: 1;
  color: #ffffff;

  border: 2.5px solid ${({ theme }) => theme.COLORS.COMIC_INK};
  box-shadow: 2px 2px 0 ${({ theme }) => theme.COLORS.COMIC_INK};
`

export const GitOverviewItem = styled.div<{
  $tone: StatTone
  $rotate: number
}>`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;

  padding: 12px 8px 10px;

  ${({ theme, $tone, $rotate }) => css`
    background-color: ${TONE_STYLES[$tone].bg};
    background-image: radial-gradient(
      rgba(17, 17, 17, 0.14) 1px,
      transparent 1px
    );
    background-size: 8px 8px;

    border: 3.5px solid ${theme.COLORS.COMIC_INK};
    box-shadow: 5px 5px 0 ${theme.COLORS.COMIC_INK};
    transform: rotate(${$rotate}deg);

    transition:
      transform 0.16s ease,
      box-shadow 0.16s ease;

    &:hover {
      transform: translate(-2px, -3px) rotate(0deg) scale(1.03);
      box-shadow: 7px 7px 0 ${theme.COLORS.COMIC_INK};
    }

    ${StatTag} {
      background: ${TONE_STYLES[$tone].tagBg};
    }

    strong {
      font-family: ${theme.FONTS.COMIC_DISPLAY};
      font-size: clamp(32px, 3vw, 44px);
      letter-spacing: 0.04em;
      line-height: 1;
      color: ${TONE_STYLES[$tone].valueColor};
      -webkit-text-stroke: ${$tone === 'yellow' ? '0px' : '1.5px #111111'};
      text-shadow: ${$tone === 'yellow'
        ? '2px 2px 0 #ffffff'
        : '3px 3px 0 #111111'};
    }

    > span:last-child {
      text-align: center;
      font-family: ${theme.FONTS.COMIC_BODY};
      font-size: clamp(11px, 0.9vw, 13px);
      font-weight: 700;
      text-transform: uppercase;
      line-height: 1.15;
      color: ${TONE_STYLES[$tone].labelColor};
    }
  `}
`
