import styled, { css } from 'styled-components'

import type { ContactLinkTone } from './consts'

export const ContactSectionContainer = styled.div`
  display: flex;
  flex-direction: column;

  width: 100%;
  min-height: 100vh;

  padding: 120px 10% 80px;
  gap: 28px;

  scroll-margin-top: 96px;
  scroll-snap-align: start;
  animation: fadeIn 0.5s ease-in-out;

  @media (max-width: 925px) {
    padding: 112px 10% 72px;
  }
`

export const ContactHero = styled.div`
  display: flex;
  flex-direction: column;

  max-width: 760px;
  gap: 16px;

  h2 {
    text-align: left;
  }
`

export const ContactIntro = styled.p`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.SMALL};
    color: ${theme.COLORS.GRAY_350};
    font-weight: ${theme.FONT_WEIGHT.REGULAR};
    line-height: 1.85;

    @media (max-width: 1333px) {
      font-size: ${theme.FONT_SIZE.XSMALL};
    }
  `}
`

export const ContactContentGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(320px, 0.88fr) minmax(0, 1.12fr);

  gap: 20px;

  @media (max-width: 1180px) {
    grid-template-columns: 1fr;
  }
`

const panelBackground = `
  radial-gradient(circle at top right, rgba(255, 122, 26, 0.11) 0%, transparent 34%),
  radial-gradient(circle at top left, rgba(51, 209, 220, 0.08) 0%, transparent 28%),
  linear-gradient(160deg, rgba(20, 15, 42, 0.98) 0%, rgba(9, 7, 20, 0.97) 100%)
`

export const ContactInfoPanel = styled.div`
  display: flex;
  flex-direction: column;

  padding: 32px;
  gap: 24px;

  border-radius: 32px;
  border: 1px solid ${({ theme }) => theme.COLORS.PRIMARY_SURFACE};
  background: ${panelBackground};
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.22);

  @media (max-width: 925px) {
    padding: 24px 20px;
  }
`

export const ContactInfoHeader = styled.div`
  display: flex;
  flex-direction: column;

  gap: 10px;
`

export const ContactEyebrow = styled.span`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.XSMALL};
    color: ${theme.COLORS.ACCENT_WARM_SOFT};
    font-weight: ${theme.FONT_WEIGHT.BOLD};
    letter-spacing: 0.18em;
    text-transform: uppercase;
  `}
`

export const ContactPanelTitle = styled.h3`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: clamp(${theme.FONT_SIZE.XLARGE}, 2.4vw, ${theme.FONT_SIZE.XXLARGE});
    color: ${theme.COLORS.GRAY_0};
    font-weight: ${theme.FONT_WEIGHT.MEDIUM};
    line-height: 1.2;
  `}
`

export const ContactPanelDescription = styled.p`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.SMALL};
    color: ${theme.COLORS.GRAY_350};
    font-weight: ${theme.FONT_WEIGHT.REGULAR};
    line-height: 1.8;

    @media (max-width: 1333px) {
      font-size: ${theme.FONT_SIZE.XSMALL};
    }
  `}
`

export const ContactLinksList = styled.div`
  display: grid;

  gap: 14px;
`

export const ContactLinkCard = styled.a<{ $tone: ContactLinkTone }>`
  ${({ theme, $tone }) => css`
    display: flex;
    align-items: center;
    justify-content: space-between;

    gap: 16px;
    padding: 16px 18px;

    border-radius: 22px;
    border: 1px solid ${theme.COLORS[$tone] === theme.COLORS.PRIMARY
      ? theme.COLORS.PRIMARY_SURFACE
      : $tone === 'ACCENT_COOL'
        ? theme.COLORS.ACCENT_COOL_SURFACE
        : theme.COLORS.ACCENT_WARM_SURFACE};
    background: linear-gradient(
      160deg,
      rgba(21, 16, 41, 0.86) 0%,
      rgba(12, 9, 27, 0.94) 100%
    );

    text-decoration: none;
    transition:
      transform 0.22s ease,
      border-color 0.22s ease,
      box-shadow 0.22s ease;

    &:hover {
      transform: translateY(-3px);
      border-color: ${theme.COLORS[$tone]};
      box-shadow: 0 18px 36px rgba(0, 0, 0, 0.18);
    }
  `}
`

export const ContactLinkMeta = styled.div`
  display: flex;
  align-items: center;

  gap: 14px;
`

export const ContactLinkIcon = styled.div<{ $tone: ContactLinkTone }>`
  ${({ theme, $tone }) => css`
    display: flex;
    align-items: center;
    justify-content: center;

    width: 46px;
    height: 46px;

    border-radius: 16px;
    border: 1px solid ${theme.COLORS[$tone] === theme.COLORS.PRIMARY
      ? theme.COLORS.PRIMARY_SURFACE
      : $tone === 'ACCENT_COOL'
        ? theme.COLORS.ACCENT_COOL_SURFACE
        : theme.COLORS.ACCENT_WARM_SURFACE};
    background: ${$tone === 'PRIMARY'
      ? 'rgba(123, 77, 255, 0.12)'
      : $tone === 'ACCENT_COOL'
        ? 'rgba(51, 209, 220, 0.1)'
        : 'rgba(255, 122, 26, 0.1)'};

    flex-shrink: 0;
  `}
`

export const ContactLinkCopy = styled.div`
  display: flex;
  flex-direction: column;

  gap: 6px;
`

export const ContactLinkLabel = styled.span`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.MEDIUM};
    color: ${theme.COLORS.GRAY_0};
    font-weight: ${theme.FONT_WEIGHT.MEDIUM};
  `}
`

export const ContactLinkDescription = styled.span`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.XSMALL};
    color: ${theme.COLORS.GRAY_500};
    line-height: 1.7;
  `}
`

export const ContactLinkArrow = styled.div<{ $tone: ContactLinkTone }>`
  ${({ theme, $tone }) => css`
    display: flex;
    align-items: center;
    justify-content: center;

    width: 36px;
    height: 36px;

    border-radius: 999px;
    border: 1px solid ${theme.COLORS[$tone] === theme.COLORS.PRIMARY
      ? theme.COLORS.PRIMARY_SURFACE
      : $tone === 'ACCENT_COOL'
        ? theme.COLORS.ACCENT_COOL_SURFACE
        : theme.COLORS.ACCENT_WARM_SURFACE};
    background: ${theme.COLORS.SURFACE_2};

    flex-shrink: 0;
  `}
`

export const ContactFormPanel = styled.div`
  display: flex;
  flex-direction: column;

  padding: 32px;
  gap: 24px;

  overflow: hidden;
  border-radius: 32px;
  border: 1px solid ${({ theme }) => theme.COLORS.PRIMARY_SURFACE};
  background:
    radial-gradient(circle at top right, rgba(123, 77, 255, 0.14) 0%, transparent 30%),
    radial-gradient(circle at bottom left, rgba(51, 209, 220, 0.08) 0%, transparent 24%),
    linear-gradient(160deg, rgba(20, 15, 42, 0.98) 0%, rgba(9, 7, 20, 0.97) 100%);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.24);

  @media (max-width: 925px) {
    padding: 24px 20px;
  }
`

export const ContactFormHeader = styled.div`
  display: flex;
  flex-direction: column;

  max-width: 720px;
  gap: 10px;
`

export const ContactForm = styled.form`
  display: flex;
  flex-direction: column;

  gap: 18px;
`

export const ContactFieldsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  gap: 16px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

export const ContactField = styled.div`
  display: flex;
  flex-direction: column;

  gap: 8px;
`

export const ContactFieldLabel = styled.label`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.XSMALL};
    color: ${theme.COLORS.GRAY_200};
    font-weight: ${theme.FONT_WEIGHT.BOLD};
    letter-spacing: 0.12em;
    text-transform: uppercase;
  `}
`

const fieldStyles = css`
  width: 100%;

  padding: 18px 16px;

  border-radius: 18px;
  border: 1px solid ${({ theme }) => theme.COLORS.PRIMARY_SURFACE};
  background:
    linear-gradient(
      160deg,
      rgba(21, 16, 41, 0.92) 0%,
      rgba(12, 9, 27, 0.96) 100%
    );

  font-family: ${({ theme }) => theme.FONTS.PRIMARY};
  font-size: ${({ theme }) => theme.FONT_SIZE.SMALL};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT.REGULAR};
  color: ${({ theme }) => theme.COLORS.GRAY_200};

  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.2s ease;

  &::placeholder {
    color: ${({ theme }) => theme.COLORS.GRAY_650};
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.COLORS.ACCENT_COOL};
    box-shadow:
      0 0 0 1px ${({ theme }) => theme.COLORS.ACCENT_COOL},
      0 0 24px rgba(51, 209, 220, 0.08);
    transform: translateY(-1px);
  }
`

export const ContactInput = styled.input`
  ${fieldStyles}

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  &[type='number'] {
    -moz-appearance: textfield;
  }
`

export const ContactTextarea = styled.textarea`
  ${fieldStyles}

  min-height: 210px;
  resize: vertical;
`

export const ContactFormFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 16px;

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: stretch;

    button {
      width: 100% !important;
    }
  }
`

export const ContactFormNote = styled.p`
  ${({ theme }) => css`
    max-width: 420px;

    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.XSMALL};
    color: ${theme.COLORS.GRAY_500};
    line-height: 1.75;
  `}
`
