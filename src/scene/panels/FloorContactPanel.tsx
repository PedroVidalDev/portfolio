import emailjs from '@emailjs/browser'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import styled from 'styled-components'

import { Button } from 'components/Button'
import { Icon } from 'components/Icon'
import { useLanguageContext } from 'contexts/LanguageContext'
import {
  CONTACT_LINKS,
  CONTACT_MESSAGE_HINT,
} from 'pages/ContactSection/consts'
import { toastEmmiter } from 'utils/toast'

const TabletFrame = styled.div<{ $compact?: boolean }>`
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

const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(51, 209, 220, 0.2);
  flex-wrap: wrap;
`

const Heading = styled.h2<{ $compact?: boolean }>`
  font-size: ${({ $compact }) => ($compact ? '18px' : '22px')};
  font-weight: 700;
  color: ${({ theme }) => theme.COLORS.GRAY_0};

  span {
    color: ${({ theme }) => theme.COLORS.ACCENT_COOL};
  }
`

const DogBadge = styled.span`
  font-size: 10.5px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 122, 26, 0.15);
  border: 1px solid rgba(255, 122, 26, 0.45);
  color: ${({ theme }) => theme.COLORS.ACCENT_WARM_SOFT};
`

const Grid = styled.div<{ $compact?: boolean }>`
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

const LinksColumn = styled.div<{ $compact?: boolean }>`
  display: ${({ $compact }) => ($compact ? 'grid' : 'flex')};
  grid-template-columns: ${({ $compact }) =>
    $compact ? 'repeat(2, 1fr)' : 'none'};
  flex-direction: column;
  gap: 8px;
  overflow-y: ${({ $compact }) => ($compact ? 'visible' : 'auto')};
  padding-right: ${({ $compact }) => ($compact ? '0' : '4px')};
`

const LinkCard = styled.a<{ $compact?: boolean }>`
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

const LinkMeta = styled.div`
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

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
`

const TwoCols = styled.div<{ $compact?: boolean }>`
  display: grid;
  grid-template-columns: ${({ $compact }) => ($compact ? '1fr' : '1fr 1fr')};
  gap: 10px;
`

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

const Label = styled.label`
  font-size: 11px;
  font-weight: 500;
  color: ${({ theme }) => theme.COLORS.GRAY_300};
`

const Input = styled.input`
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

const Textarea = styled.textarea`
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

const FooterRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  flex-wrap: wrap;
`

const TinyNote = styled.span`
  font-size: 10.5px;
  color: ${({ theme }) => theme.COLORS.GRAY_500};
`

interface FloorContactPanelProps {
  compact?: boolean
}

export const FloorContactPanel = ({
  compact = false,
}: FloorContactPanelProps) => {
  const { t } = useTranslation()
  const { currentLang } = useLanguageContext()
  const lang = (currentLang === 'en' ? 'en' : 'pt') as 'en' | 'pt'

  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target

    if (name === 'phone') {
      const numbers = value.replace(/\D/g, '')
      let formatted = ''
      if (numbers.length <= 2) {
        formatted = numbers
      } else if (numbers.length <= 7) {
        formatted = `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`
      } else if (numbers.length <= 11) {
        formatted = `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7)}`
      } else {
        formatted = `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`
      }
      setFormData((prev) => ({ ...prev, [name]: formatted }))
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }
  }

  const handleSubmit = (event?: React.FormEvent<HTMLFormElement>) => {
    event?.preventDefault()

    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!formData.name || !formData.subject || !formData.message) {
      toastEmmiter(t('contact.requiredFields'), 'error')
      return
    }

    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
      toastEmmiter(t('contact.invalidEmail'), 'error')
      return
    }

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, formData, {
        publicKey: PUBLIC_KEY,
      })
      .then(
        () => {
          toastEmmiter(t('contact.successMessage'), 'success')
          setFormData({
            name: '',
            subject: '',
            email: '',
            phone: '',
            message: '',
          })
        },
        () => {
          toastEmmiter(t('contact.errorMessage'), 'error')
        },
      )
  }

  return (
    <TabletFrame $compact={compact}>
      <HeaderRow>
        <Heading $compact={compact}>
          <span>{t('contact.contactTitle.part1')}</span>
          {t('contact.contactTitle.part2')}
          {t('contact.contactTitle.part3')}
        </Heading>
        <DogBadge>
          {lang === 'pt' ? '🐾 Cantinho do Contato' : '🐾 Dog Corner Contact'}
        </DogBadge>
      </HeaderRow>

      <Grid $compact={compact} className={compact ? 'embedded-scrollable' : ''}>
        <LinksColumn
          $compact={compact}
          className={!compact ? 'embedded-scrollable' : ''}
        >
          {CONTACT_LINKS.map((link) => (
            <LinkCard
              key={link.label}
              href={link.href}
              target='_blank'
              rel='noreferrer'
              $compact={compact}
            >
              <LinkMeta>
                <Icon name={link.iconName} size={17} color={link.tone} />
                <div>
                  <strong>{link.label}</strong>
                  {!compact && <small>{link.description[lang]}</small>}
                </div>
              </LinkMeta>
              <Icon name='FaArrowRight' size={12} color={link.tone} />
            </LinkCard>
          ))}
        </LinksColumn>

        <Form onSubmit={handleSubmit}>
          <TwoCols $compact={compact}>
            <Field>
              <Label htmlFor='room-contact-name'>
                {t('contact.inputs.name')}
              </Label>
              <Input
                id='room-contact-name'
                name='name'
                type='text'
                value={formData.name}
                onChange={handleInputChange}
              />
            </Field>
            <Field>
              <Label htmlFor='room-contact-subject'>
                {t('contact.inputs.subject')}
              </Label>
              <Input
                id='room-contact-subject'
                name='subject'
                type='text'
                value={formData.subject}
                onChange={handleInputChange}
              />
            </Field>
          </TwoCols>

          <TwoCols $compact={compact}>
            <Field>
              <Label htmlFor='room-contact-email'>
                {t('contact.inputs.email')}
              </Label>
              <Input
                id='room-contact-email'
                name='email'
                type='email'
                value={formData.email}
                onChange={handleInputChange}
              />
            </Field>
            <Field>
              <Label htmlFor='room-contact-phone'>
                {t('contact.inputs.phone')}
              </Label>
              <Input
                id='room-contact-phone'
                name='phone'
                type='text'
                value={formData.phone}
                onChange={handleInputChange}
              />
            </Field>
          </TwoCols>

          <Field style={{ flex: 1 }}>
            <Label htmlFor='room-contact-message'>
              {t('contact.inputs.message')}
            </Label>
            <Textarea
              id='room-contact-message'
              name='message'
              placeholder={CONTACT_MESSAGE_HINT[lang]}
              value={formData.message}
              onChange={handleInputChange}
            />
          </Field>

          <FooterRow>
            <TinyNote>© {new Date().getFullYear()} Pedro Vidal</TinyNote>
            <Button
              label={t('contact.contactButton')}
              type='primary'
              color='ACCENT_WARM'
              icon='FaPaperPlane'
              onClick={() => handleSubmit()}
            />
          </FooterRow>
        </Form>
      </Grid>
    </TabletFrame>
  )
}
