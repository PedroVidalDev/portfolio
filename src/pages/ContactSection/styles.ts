import styled from 'styled-components'

export const ContactSectionContainer = styled.div`
  display: flex;
  flex-direction: row;

  width: 100%;
  min-height: 100vh;

  align-items: center;
  justify-content: center;

  padding: 120px 10% 80px;
  gap: 48px;

  scroll-margin-top: 96px;
  scroll-snap-align: start;
  animation: fadeIn 0.5s ease-in-out;

  @media (max-width: 925px) {
    flex-direction: column-reverse;

    justify-content: flex-end;

    gap: 16px;
    padding: 112px 10% 72px;
  }
`

export const ContactForm = styled.form`
  display: flex;
  flex-direction: column;

  background-color: ${({ theme }) => theme.COLORS.SURFACE_1};
  border: 1px solid ${({ theme }) => theme.COLORS.PRIMARY_SURFACE};

  width: 100%;
  height: 80%;
  min-height: 520px;

  border-radius: 24px;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.24);

  gap: 16px;
  padding: 24px;

  div {
    display: flex;
    flex-direction: row;

    gap: 16px;

    @media (max-width: 512px) {
      flex-direction: column;
    }
  }
`

export const ContactInput = styled.input`
  width: 100%;

  padding: 18px 16px;

  background: ${({ theme }) => theme.COLORS.SURFACE_2};
  border: 1px solid transparent;

  font-family: ${({ theme }) => theme.FONTS.PRIMARY};
  font-size: ${({ theme }) => theme.FONT_SIZE.SMALL};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT.REGULAR};
  color: ${({ theme }) => theme.COLORS.GRAY_300};

  border-radius: 8px;

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  &[type='number'] {
    -moz-appearance: textfield;
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.COLORS.ACCENT_COOL};
    box-shadow: 0 0 0 1px ${({ theme }) => theme.COLORS.ACCENT_COOL};
  }
`

export const ContactTextarea = styled.textarea`
  width: 100%;
  height: 100%;

  padding: 18px 16px;

  background: ${({ theme }) => theme.COLORS.SURFACE_2};
  border: 1px solid transparent;
  border-radius: 8px;

  font-family: ${({ theme }) => theme.FONTS.PRIMARY};
  font-size: ${({ theme }) => theme.FONT_SIZE.SMALL};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT.REGULAR};
  color: ${({ theme }) => theme.COLORS.GRAY_300};

  resize: none;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.COLORS.ACCENT_COOL};
    box-shadow: 0 0 0 1px ${({ theme }) => theme.COLORS.ACCENT_COOL};
  }
`

export const ContactTextSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  width: 100%;

  p {
    font-family: ${({ theme }) => theme.FONTS.PRIMARY};
    font-size: ${({ theme }) => theme.FONT_SIZE.SMALL};
    font-weight: ${({ theme }) => theme.FONT_WEIGHT.REGULAR};
    color: ${({ theme }) => theme.COLORS.GRAY_350};
    line-height: 1.8;

    @media (max-width: 1500px) {
      font-size: ${({ theme }) => theme.FONT_SIZE.XSMALL};
    }
  }

  h2 {
    text-align: left !important;
  }

  @media (max-width: 925px) {
    align-items: center;
    text-align: center;

    h2 {
      text-align: center !important;
    }
  }
`
