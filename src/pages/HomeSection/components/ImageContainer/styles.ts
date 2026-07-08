import styled from 'styled-components'

type SocialTone = 'PRIMARY' | 'ACCENT_COOL' | 'ACCENT_WARM'

interface ImageContainerProps {
  $backgroundImage: string
}

export const ImageContainerScrap = styled.div`
  display: flex;
  align-items: center;

  gap: 24px;

  height: 100%;
  width: fit-content;

  @media (max-width: 1084px) {
    height: fit-content;
    width: 100%;

    flex-direction: column-reverse;
  }
`

export const ImageContainer = styled.div<ImageContainerProps>`
  min-width: clamp(320px, 30vw, 520px);
  width: clamp(320px, 30vw, 520px);
  height: clamp(420px, 70vh, 640px);

  border-radius: 24px;
  border: 1px solid ${({ theme }) => theme.COLORS.PRIMARY_SURFACE};
  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.32),
    0 0 0 1px rgba(255, 122, 26, 0.08);

  background-image: url(${(props) => props.$backgroundImage});
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;

  @media (max-width: 1333px) {
    width: clamp(360px, 34vw, 440px);
    min-width: 360px;
    height: clamp(360px, 58vh, 520px);
  }

  @media (max-width: 1084px) {
    width: min(100%, 420px);
    min-width: min(100%, 420px);
    height: 420px;
  }

  @media (max-width: 512px) {
    height: 340px;
    min-width: 100%;
  }
`

export const ButtonsContainer = styled.div`
  display: flex;
  flex-direction: column;

  gap: 16px;

  height: 100%;

  justify-content: center;

  @media (max-width: 1084px) {
    flex-direction: row;

    height: fit-content;
    max-width: fit-content;
  }
`

export const Social = styled.div<{ $tone: SocialTone }>`
  display: flex;

  align-items: center;
  justify-content: center;

  border: 2px solid ${({ theme, $tone }) => theme.COLORS[$tone]};
  border-radius: 100%;
  background: ${({ theme }) => theme.COLORS.SURFACE_1};

  padding: 12px;

  cursor: pointer;

  transition: 0.35s ease;

  &:hover {
    transform: scale(1.08);
  }

  svg {
    transition: 0.5s;
  }

  &:hover svg {
    filter: brightness(1.35)
      drop-shadow(0px 0px 20px ${({ theme, $tone }) => theme.COLORS[$tone]})
      drop-shadow(0px 0px 40px ${({ theme, $tone }) => theme.COLORS[$tone]});
  }

  @media (max-width: 1333px) {
    padding: 8px;

    svg {
      width: 16px;
      height: 16px;
    }
  }
`
