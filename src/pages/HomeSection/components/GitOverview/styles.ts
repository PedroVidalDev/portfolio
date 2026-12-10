import styled, { css } from 'styled-components'
import type { AppTheme } from 'themes'

type StatTone = 'yellow' | 'cyan' | 'purple'

const getToneStyle = (theme: AppTheme, tone: StatTone) => {
  if (theme.MODE === 'dark') {
    const darkStyles: Record<
      StatTone,
      {
        bg: string
        valueColor: string
        labelColor: string
        tagBg: string
        tagColor: string
        stroke: string
        shadow: string
      }
    > = {
      yellow: {
        bg: '#dfe6ff',
        valueColor: '#0b0d17',
        labelColor: '#0b0d17',
        tagBg: '#7b4dff',
        tagColor: '#f5f7ff',
        stroke: '0px',
        shadow: '2px 2px 0 #a982ff',
      },
      cyan: {
        bg: '#33d1dc',
        valueColor: '#0b0d17',
        labelColor: '#0b0d17',
        tagBg: '#080a12',
        tagColor: '#33d1dc',
        stroke: '0px',
        shadow: '2px 2px 0 #f5f7ff',
      },
      purple: {
        bg: '#7b4dff',
        valueColor: '#f5f7ff',
        labelColor: '#edf0ff',
        tagBg: '#080a12',
        tagColor: '#dfe6ff',
        stroke: '1.5px #0b0d17',
        shadow: '3px 3px 0 #0b0d17',
      },
    }

    return darkStyles[tone]
  }

  const lightStyles: Record<
    StatTone,
    {
      bg: string
      valueColor: string
      labelColor: string
      tagBg: string
      tagColor: string
      stroke: string
      shadow: string
    }
  > = {
    yellow: {
      bg: '#ffd43b',
      valueColor: '#111111',
      labelColor: '#111111',
      tagBg: '#ff3b30',
      tagColor: '#ffffff',
      stroke: '0px',
      shadow: '2px 2px 0 #ffffff',
    },
    cyan: {
      bg: '#00c2ff',
      valueColor: '#ffffff',
      labelColor: '#111111',
      tagBg: '#111111',
      tagColor: '#ffffff',
      stroke: '1.5px #111111',
      shadow: '3px 3px 0 #111111',
    },
    purple: {
      bg: '#7b4dff',
      valueColor: '#ffe45e',
      labelColor: '#ffffff',
      tagBg: '#ff3b30',
      tagColor: '#ffffff',
      stroke: '1.5px #111111',
      shadow: '3px 3px 0 #111111',
    },
  }

  return lightStyles[tone]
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

  border: 2.5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 2px 2px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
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

  ${({ theme, $tone, $rotate }) => {
    const toneStyle = getToneStyle(theme, $tone)
    return css`
      background-color: ${toneStyle.bg};
      background-image: radial-gradient(
        rgba(17, 17, 17, 0.14) 1px,
        transparent 1px
      );
      background-size: 8px 8px;

      border: 3.5px solid ${theme.COLORS.COMIC_BORDER};
      box-shadow: 5px 5px 0 ${theme.COLORS.COMIC_SHADOW};
      transform: rotate(${$rotate}deg);

      transition:
        transform 0.16s ease,
        box-shadow 0.16s ease;

      &:hover {
        transform: translate(-2px, -3px) rotate(0deg) scale(1.03);
        box-shadow: 7px 7px 0 ${theme.COLORS.COMIC_SHADOW};
      }

      ${StatTag} {
        background: ${toneStyle.tagBg};
        color: ${toneStyle.tagColor};
      }

      strong {
        font-family: ${theme.FONTS.COMIC_DISPLAY};
        font-size: clamp(32px, 3vw, 44px);
        letter-spacing: 0.04em;
        line-height: 1;
        color: ${toneStyle.valueColor};
        -webkit-text-stroke: ${toneStyle.stroke};
        text-shadow: ${toneStyle.shadow};
      }

      > span:last-child {
        text-align: center;
        font-family: ${theme.FONTS.COMIC_BODY};
        font-size: clamp(11px, 0.9vw, 13px);
        font-weight: 700;
        text-transform: uppercase;
        line-height: 1.15;
        color: ${toneStyle.labelColor};
      }
    `
  }}
`
