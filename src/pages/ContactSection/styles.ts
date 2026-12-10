import styled, { css } from 'styled-components'
import { SpiderSticker } from 'components/SpiderSticker'
import type { AppTheme } from 'themes'
import type { ContactLinkTone } from './consts'

const getLinkToneBg = (theme: AppTheme, tone: ContactLinkTone) => {
  switch (tone) {
    case 'PRIMARY':
      return theme.COLORS.COMIC_PURPLE_SOFT
    case 'ACCENT_COOL':
      return theme.COLORS.COMIC_CYAN
    case 'ACCENT_WARM':
      return theme.COLORS.COMIC_YELLOW
  }
}

export const ContactSectionContainer = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;

  width: 100%;
  min-height: 100%;

  padding: 14px clamp(16px, 4vw, 56px);

  background-color: ${({ theme }) => theme.COLORS.COMIC_PAPER};
  background-image:
    radial-gradient(
      ${({ theme }) => theme.COLORS.COMIC_HALFTONE} 1.25px,
      transparent 1.25px
    ),
    repeating-conic-gradient(
      from 8deg at 22% 72%,
      ${({ theme }) => theme.COLORS.COMIC_RAY_CONTACT} 0deg 10deg,
      transparent 10deg 22deg
    );
  background-size:
    14px 14px,
    100% 100%;

  @media (max-width: 1024px) {
    justify-content: flex-start;
    padding: 16px 14px 28px;
  }
`

export const ContactSpiderAccent = styled(SpiderSticker)`
  bottom: 14px;
  right: 12px;

  @media (max-width: 1380px) {
    bottom: auto;
    top: 6px;
    right: 8px;
    width: 82px;
  }

  @media (max-width: 640px) {
    top: 4px;
    right: 4px;
    width: 64px;
  }
`

export const ContactPageSheet = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 12px;

  width: 100%;
  max-width: 1240px;
  margin: auto 0;
`

export const ContactMastheadStrip = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;

  padding: 7px 14px;

  background: ${({ theme }) => theme.COLORS.COMIC_PANEL};
  border: 4px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 5px 5px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

  @media (max-width: 640px) {
    padding: 7px 10px;
  }
`

export const ContactMastheadLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
`

export const ContactPageBadge = styled.span`
  padding: 4px 12px;

  background: ${({ theme }) => theme.COLORS.COMIC_PURPLE};
  color: ${({ theme }) => theme.COLORS.COMIC_ON_DARK};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 20px;
  letter-spacing: 0.08em;
  line-height: 1;
  text-transform: uppercase;

  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  transform: rotate(-2deg);
`

export const ContactChapterTag = styled.span`
  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: clamp(19px, 2vw, 25px);
  letter-spacing: 0.08em;
  line-height: 1;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
  text-transform: uppercase;
`

export const ContactStamp = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  padding: 4px 10px;

  background: ${({ theme }) => theme.COLORS.COMIC_PAPER_ALT};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  transform: rotate(1.5deg);

  @media (max-width: 640px) {
    display: none;
  }

  span {
    font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: ${({ theme }) => theme.COLORS.COMIC_INK};
    text-transform: uppercase;
  }

  strong {
    font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
    font-size: 16px;
    letter-spacing: 0.08em;
    line-height: 1;
    color: ${({ theme }) => theme.COLORS.COMIC_CYAN};
    text-transform: uppercase;
  }
`

export const ContactHeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`

export const ContactComicTitle = styled.h1`
  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: clamp(32px, 3.4vw, 48px);
  letter-spacing: 0.04em;
  line-height: 0.96;
  text-transform: uppercase;

  ${({ theme }) =>
    theme.MODE === 'dark'
      ? css`
          color: ${theme.COLORS.COMIC_INK};
          -webkit-text-stroke: 1.5px ${theme.COLORS.COMIC_ON_LIGHT};
          text-shadow:
            3px 3px 0 ${theme.COLORS.COMIC_RED},
            6px 6px 0 ${theme.COLORS.COMIC_ON_LIGHT};

          span {
            color: ${theme.COLORS.COMIC_CYAN};
          }
        `
      : css`
          color: ${theme.COLORS.COMIC_PURPLE};
          -webkit-text-stroke: 1.8px ${theme.COLORS.COMIC_BORDER};
          text-shadow:
            3px 3px 0 ${theme.COLORS.COMIC_YELLOW},
            6px 6px 0 ${theme.COLORS.COMIC_SHADOW};

          span {
            color: ${theme.COLORS.COMIC_RED};
          }
        `}
`

export const ContactIntroBubble = styled.p`
  flex: 1;
  min-width: 280px;
  max-width: 580px;
  padding: 9px 14px;

  background: ${({ theme }) => theme.COLORS.COMIC_PANEL};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  border-radius: 12px;
  box-shadow: 4px 4px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
`

export const ContactContentGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.06fr);
  align-items: stretch;
  gap: 18px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`

export const ContactLeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`

export const ContactSignalCard = styled.div`
  position: relative;

  background: ${({ theme }) => theme.COLORS.COMIC_BADGE_BG};
  border: 4px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 7px 7px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  transform: rotate(-0.6deg);
`

export const ContactSignalCaption = styled.div`
  padding: 5px 12px;

  background: ${({ theme }) => theme.COLORS.COMIC_YELLOW};
  color: ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 16px;
  letter-spacing: 0.06em;
  text-transform: uppercase;

  border-bottom: 3.5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
`

export const ContactSignalImage = styled.img`
  display: block;
  width: 100%;
  height: clamp(205px, 27dvh, 255px);
  object-fit: cover;
  object-position: 50% 45.5%;
`

export const ContactBurstAnchor = styled.div`
  position: absolute;
  top: -16px;
  right: -12px;
  z-index: 4;
`

export const ContactInfoPanel = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;

  padding: 14px 16px;

  background: ${({ theme }) => theme.COLORS.COMIC_PANEL};
  border: 4px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 7px 7px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

  @media (max-width: 980px) {
    display: none;
  }
`

export const ContactEyebrow = styled.span`
  display: inline-block;
  margin-bottom: 6px;
  padding: 2px 10px;

  background: ${({ theme }) => theme.COLORS.COMIC_BADGE_BG};
  color: ${({ theme }) => theme.COLORS.COMIC_BADGE_TEXT};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 15px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`

export const ContactPanelTitle = styled.h2`
  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: clamp(24px, 2.4vw, 32px);
  letter-spacing: 0.04em;
  line-height: 1.05;
  text-transform: uppercase;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
`

export const ContactPanelDescription = styled.p`
  margin-top: 6px;
  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: 14px;
  font-weight: 700;
  line-height: 1.45;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
`

export const ContactLinksList = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;

  > a:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }

  @media (max-width: 540px) {
    grid-template-columns: 1fr;
  }
`

export const ContactLinkLabel = styled.strong`
  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 20px;
  letter-spacing: 0.05em;
  line-height: 1;
  text-transform: uppercase;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
`

export const ContactLinkDescription = styled.span`
  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
`

export const ContactLinkCard = styled.a<{ $tone: ContactLinkTone }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;

  padding: 9px 10px;

  background: ${({ theme }) => theme.COLORS.COMIC_PAPER};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

  transition:
    transform 0.14s ease,
    box-shadow 0.14s ease,
    background-color 0.14s ease;

  &:hover {
    background: ${({ theme, $tone }) => getLinkToneBg(theme, $tone)};
    transform: translate(-2px, -2px);
    box-shadow: 5px 5px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

    ${ContactLinkLabel}, ${ContactLinkDescription} {
      color: ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT};
    }
  }
`

export const ContactLinkMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`

export const ContactLinkIcon = styled.div<{ $tone: ContactLinkTone }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 38px;
  height: 38px;

  background: ${({ theme, $tone }) => getLinkToneBg(theme, $tone)};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 2px 2px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
`

export const ContactLinkCopy = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`

export const ContactLinkArrow = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 28px;
  height: 28px;

  background: ${({ theme }) => theme.COLORS.COMIC_PANEL};
  border: 2.5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
`

export const ContactFormPanel = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;

  padding: 16px 20px;

  background: ${({ theme }) => theme.COLORS.COMIC_PANEL};
  background-image: radial-gradient(
    ${({ theme }) => theme.COLORS.COMIC_HALFTONE_ACCENT} 1.2px,
    transparent 1.2px
  );
  background-size: 10px 10px;

  border: 4px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 8px 8px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
`

export const ContactFormHeader = styled.div`
  padding: 9px 12px;

  background: ${({ theme }) => theme.COLORS.COMIC_YELLOW};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

  ${ContactPanelTitle}, ${ContactPanelDescription} {
    color: ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT};
  }
`

export const ContactForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
`

export const ContactFieldsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`

export const ContactField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

export const ContactFieldLabel = styled.label`
  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 16px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
`

const inputStyles = css`
  width: 100%;
  padding: 8px 11px;

  background: ${({ theme }) => theme.COLORS.COMIC_PAPER};
  color: ${({ theme }) => theme.COLORS.COMIC_INK};

  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: 14px;
  font-weight: 700;

  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  outline: none;

  transition:
    transform 0.12s ease,
    box-shadow 0.12s ease,
    background-color 0.12s ease;

  &:focus {
    background: ${({ theme }) => theme.COLORS.COMIC_PANEL};
    box-shadow: 5px 5px 0 ${({ theme }) => theme.COLORS.COMIC_CYAN};
    transform: translate(-1px, -1px);
  }

  &::placeholder {
    color: ${({ theme }) => theme.COLORS.COMIC_PLACEHOLDER};
  }
`

export const ContactInput = styled.input`
  ${inputStyles}
`

export const ContactTextarea = styled.textarea`
  ${inputStyles}
  resize: vertical;
  min-height: 78px;
`

export const ContactFormFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 4px;
`

export const ContactFormNote = styled.p`
  flex: 1;
  min-width: 200px;

  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: 12px;
  font-weight: 700;
  line-height: 1.4;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
`

export const ContactSubmitButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 13px 26px;

  background: ${({ theme }) => theme.COLORS.COMIC_RED};
  color: ${({ theme }) => theme.COLORS.COMIC_ON_DARK};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 22px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  line-height: 1;

  border: 4px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 5px 5px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  cursor: pointer;

  transition:
    transform 0.14s ease,
    box-shadow 0.14s ease,
    background-color 0.14s ease,
    color 0.14s ease;

  &:hover {
    background: ${({ theme }) =>
      theme.MODE === 'dark'
        ? theme.COLORS.COMIC_CYAN
        : theme.COLORS.COMIC_PURPLE};
    color: ${({ theme }) =>
      theme.MODE === 'dark'
        ? theme.COLORS.COMIC_ON_LIGHT
        : theme.COLORS.COMIC_ON_DARK};
    transform: translate(-2px, -2px) rotate(-1deg);
    box-shadow: 7px 7px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

    svg {
      color: ${({ theme }) =>
        theme.MODE === 'dark'
          ? theme.COLORS.COMIC_ON_LIGHT
          : theme.COLORS.COMIC_ON_DARK} !important;
    }
  }

  &:active {
    transform: translate(2px, 2px);
    box-shadow: 2px 2px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  }
`
