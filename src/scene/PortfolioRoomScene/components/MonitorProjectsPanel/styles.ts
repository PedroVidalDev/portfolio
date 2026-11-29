import styled from 'styled-components'

import { DESKTOP_IFRAME_SCALE } from './consts'

export const ScreenShell = styled.div<{ $compact?: boolean }>`
  width: ${({ $compact }) => ($compact ? '370px' : '900px')};
  height: ${({ $compact }) => ($compact ? '540px' : '520px')};
  display: flex;
  flex-direction: column;
  border-radius: ${({ $compact }) => ($compact ? '18px' : '12px')};
  overflow: hidden;
  color: ${({ theme }) => theme.COLORS.GRAY_0};
  background:
    radial-gradient(
      circle at 18% 12%,
      rgba(123, 77, 255, 0.28),
      transparent 44%
    ),
    radial-gradient(
      circle at 86% 85%,
      rgba(255, 122, 26, 0.16),
      transparent 40%
    ),
    rgba(9, 6, 23, 0.96);
  border: 1px solid rgba(183, 140, 255, 0.35);
  box-shadow: inset 0 0 28px rgba(123, 77, 255, 0.15);
  user-select: text;
`

export const WindowChrome = styled.div`
  min-height: 42px;
  padding: 6px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  background: rgba(20, 14, 42, 0.96);
  border-bottom: 1px solid rgba(183, 140, 255, 0.22);
`

export const ChromeLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
`

export const ChromeDots = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;

  span {
    width: 9px;
    height: 9px;
    border-radius: 50%;
  }
`

export const ChromeActionButton = styled.button<{ $accent?: boolean }>`
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 8px;
  font-family: ${({ theme }) => theme.FONTS.PRIMARY};
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
  color: ${({ $accent }) => ($accent ? '#ffffff' : '#e8dbff')};
  background: ${({ $accent }) =>
    $accent ? 'rgba(255, 122, 26, 0.85)' : 'rgba(123, 77, 255, 0.22)'};
  border: 1px solid
    ${({ $accent }) =>
      $accent ? 'rgba(255, 165, 92, 0.7)' : 'rgba(183, 140, 255, 0.38)'};
  transition: all 0.2s ease;

  &:hover {
    background: ${({ $accent }) =>
      $accent ? '#ff7a1a' : 'rgba(123, 77, 255, 0.42)'};
  }
`

export const AddressBar = styled.div`
  flex: 1;
  min-width: 0;
  max-width: 440px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(123, 77, 255, 0.14);
  border: 1px solid rgba(183, 140, 255, 0.25);
  font-size: 10.5px;
  font-family: monospace;
  color: ${({ theme }) => theme.COLORS.LIGHTER_PRIMARY};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: center;
`

export const LivePreviewTag = styled.span`
  font-size: 11px;
  color: #9deef2;
  font-family: monospace;
`

export const IframeContainer = styled.div`
  position: relative;
  flex: 1;
  min-height: 0;
  width: 100%;
  overflow: hidden;
  background: #0d0a1c;
  touch-action: pan-y;
`

export const EmbeddedIframe = styled.iframe<{ $compact?: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  width: ${({ $compact }) =>
    $compact ? '100%' : `${100 / DESKTOP_IFRAME_SCALE}%`};
  height: ${({ $compact }) =>
    $compact ? '100%' : `${100 / DESKTOP_IFRAME_SCALE}%`};
  transform: ${({ $compact }) =>
    $compact ? 'none' : `scale(${DESKTOP_IFRAME_SCALE})`};
  transform-origin: 0 0;
  border: 0;
  background: #ffffff;
`

export const ScreenBody = styled.div<{ $compact?: boolean }>`
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: ${({ $compact }) =>
    $compact ? '1fr' : '1.08fr 0.92fr'};
  gap: ${({ $compact }) => ($compact ? '14px' : '20px')};
  padding: ${({ $compact }) => ($compact ? '16px' : '20px 24px')};
  overflow-y: ${({ $compact }) => ($compact ? 'auto' : 'hidden')};
  overscroll-behavior: contain;
  touch-action: pan-y;
  -webkit-overflow-scrolling: touch;
`

export const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
`

export const TopMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const SectionBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.COLORS.LIGHT_PRIMARY};

  strong {
    color: ${({ theme }) => theme.COLORS.ACCENT_WARM};
  }
`

export const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`

export const NavBtn = styled.button`
  cursor: pointer;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 122, 26, 0.12);
  border: 1px solid rgba(255, 122, 26, 0.45);
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 122, 26, 0.28);
  }
`

export const ProjectHeading = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

export const ProjectName = styled.h2<{ $compact?: boolean }>`
  font-size: ${({ $compact }) => ($compact ? '24px' : '30px')};
  font-weight: 700;
  line-height: 1.1;
  color: ${({ theme }) => theme.COLORS.GRAY_0};
`

export const ProjectDesc = styled.p`
  font-size: 13px;
  line-height: 1.55;
  color: ${({ theme }) => theme.COLORS.GRAY_300};
`

export const TechRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`

export const TechChip = styled.span`
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 500;
  color: ${({ theme }) => theme.COLORS.LIGHTER_PRIMARY};
  background: rgba(123, 77, 255, 0.2);
  border: 1px solid rgba(183, 140, 255, 0.35);
`

export const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`

export const RightPreview = styled.div<{
  $image: string
  $clickable: boolean
  $compact?: boolean
}>`
  position: relative;
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};
  border-radius: 14px;
  overflow: hidden;
  min-height: ${({ $compact }) => ($compact ? '170px' : 'auto')};
  border: 1px solid rgba(183, 140, 255, 0.3);
  background:
    linear-gradient(
      180deg,
      rgba(10, 7, 24, 0.12) 0%,
      rgba(10, 7, 24, 0.88) 100%
    ),
    url(${({ $image }) => $image}) center/cover no-repeat;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 14px;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: ${({ $clickable }) =>
      $clickable ? 'rgba(255, 122, 26, 0.7)' : 'rgba(183, 140, 255, 0.3)'};
  }
`

export const PreviewCaption = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;

  strong {
    font-size: 15px;
    color: ${({ theme }) => theme.COLORS.GRAY_0};
  }

  span {
    font-size: 11px;
    color: ${({ theme }) => theme.COLORS.ACCENT_COOL_SOFT};
  }
`

export const DotsIndicator = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 16px;
  background: rgba(12, 9, 28, 0.88);
  border-top: 1px solid rgba(255, 255, 255, 0.06);
`

export const DotButton = styled.button<{ $active: boolean }>`
  cursor: pointer;
  border: 0;
  height: 7px;
  width: ${({ $active }) => ($active ? '28px' : '8px')};
  border-radius: 999px;
  background: ${({ $active, theme }) =>
    $active ? theme.COLORS.ACCENT_WARM : 'rgba(183, 140, 255, 0.32)'};
  transition: all 0.25s ease;
`
