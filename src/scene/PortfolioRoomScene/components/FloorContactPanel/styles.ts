import styled from 'styled-components'

export const TabletFrame = styled.div<{ $compact?: boolean }>`
  width: ${({ $compact }) => ($compact ? '370px' : '860px')};
  height: ${({ $compact }) => ($compact ? '540px' : '520px')};
  padding: ${({ $compact }) => ($compact ? '16px' : '20px 24px')};
  display: flex;
  flex-direction: column;
  gap: ${({ $compact }) => ($compact ? '12px' : '14px')};
  border-radius: 18px;
  color: ${({ theme }) => theme.COLORS.GRAY_0};
  background:
    radial-gradient(
      circle at 12% 15%,
      rgba(51, 209, 220, 0.2),
      transparent 44%
    ),
    radial-gradient(
      circle at 88% 82%,
      rgba(255, 122, 26, 0.18),
      transparent 42%
    ),
    linear-gradient(
      160deg,
      rgba(14, 11, 30, 0.94) 0%,
      rgba(7, 6, 17, 0.96) 100%
    );
  border: 1px solid rgba(51, 209, 220, 0.35);
  box-shadow:
    inset 0 0 28px rgba(51, 209, 220, 0.1),
    0 0 28px rgba(51, 209, 220, 0.16);
  overflow: hidden;
  user-select: text;
`

export const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(51, 209, 220, 0.2);
  flex-wrap: wrap;
`

export const Heading = styled.h2<{ $compact?: boolean }>`
  font-size: ${({ $compact }) => ($compact ? '18px' : '22px')};
  font-weight: 700;
  color: ${({ theme }) => theme.COLORS.GRAY_0};

  span {
    color: ${({ theme }) => theme.COLORS.ACCENT_COOL};
  }
`

export const DogBadge = styled.span`
  font-size: 10.5px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 122, 26, 0.15);
  border: 1px solid rgba(255, 122, 26, 0.45);
  color: ${({ theme }) => theme.COLORS.ACCENT_WARM_SOFT};
`

export const Grid = styled.div<{ $compact?: boolean }>`
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: ${({ $compact }) =>
    $compact ? '1fr' : '0.78fr 1.22fr'};
  gap: ${({ $compact }) => ($compact ? '14px' : '18px')};
  overflow-y: ${({ $compact }) => ($compact ? 'auto' : 'hidden')};
  overscroll-behavior: contain;
  touch-action: pan-y;
  -webkit-overflow-scrolling: touch;
`

export const LinksColumn = styled.div<{ $compact?: boolean }>`
  display: ${({ $compact }) => ($compact ? 'grid' : 'flex')};
  grid-template-columns: ${({ $compact }) =>
    $compact ? 'repeat(2, 1fr)' : 'none'};
  flex-direction: column;
  gap: 8px;
  overflow-y: ${({ $compact }) => ($compact ? 'visible' : 'auto')};
  padding-right: ${({ $compact }) => ($compact ? '0' : '4px')};
`

export const LinkCard = styled.a<{ $compact?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: ${({ $compact }) => ($compact ? '9px 10px' : '10px 12px')};
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(183, 140, 255, 0.2);
  color: ${({ theme }) => theme.COLORS.GRAY_0};
  transition: all 0.2s ease;

  &:hover {
    background: rgba(51, 209, 220, 0.12);
    border-color: rgba(51, 209, 220, 0.5);
  }
`

export const LinkMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;

  div {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  strong {
    font-size: 12.5px;
    font-weight: 600;
  }

  small {
    font-size: 10.5px;
    color: ${({ theme }) => theme.COLORS.GRAY_450};
    line-height: 1.25;
  }
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
`

export const TwoCols = styled.div<{ $compact?: boolean }>`
  display: grid;
  grid-template-columns: ${({ $compact }) => ($compact ? '1fr' : '1fr 1fr')};
  gap: 10px;
`

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

export const Label = styled.label`
  font-size: 11px;
  font-weight: 500;
  color: ${({ theme }) => theme.COLORS.GRAY_300};
`

export const Input = styled.input`
  width: 100%;
  padding: 9px 11px;
  border-radius: 9px;
  border: 1px solid rgba(183, 140, 255, 0.24);
  background: rgba(8, 6, 20, 0.85);
  color: ${({ theme }) => theme.COLORS.GRAY_0};
  font-family: ${({ theme }) => theme.FONTS.PRIMARY};
  font-size: 13px;
  outline: none;

  &:focus {
    border-color: ${({ theme }) => theme.COLORS.ACCENT_COOL};
    box-shadow: 0 0 0 2px rgba(51, 209, 220, 0.18);
  }
`

export const Textarea = styled.textarea`
  width: 100%;
  flex: 1;
  min-height: 84px;
  resize: none;
  padding: 9px 11px;
  border-radius: 9px;
  border: 1px solid rgba(183, 140, 255, 0.24);
  background: rgba(8, 6, 20, 0.85);
  color: ${({ theme }) => theme.COLORS.GRAY_0};
  font-family: ${({ theme }) => theme.FONTS.PRIMARY};
  font-size: 13px;
  outline: none;

  &:focus {
    border-color: ${({ theme }) => theme.COLORS.ACCENT_COOL};
    box-shadow: 0 0 0 2px rgba(51, 209, 220, 0.18);
  }
`

export const FooterRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  flex-wrap: wrap;
`

export const TinyNote = styled.span`
  font-size: 10.5px;
  color: ${({ theme }) => theme.COLORS.GRAY_500};
`
