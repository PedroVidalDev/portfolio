import emailjs from '@emailjs/browser'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from 'components/Button'
import { Icon } from 'components/Icon'
import { useLanguageContext } from 'contexts/LanguageContext'
import {
  CONTACT_LINKS,
  CONTACT_MESSAGE_HINT,
} from 'pages/ContactSection/consts'
import { toastEmmiter } from 'utils/toast'

import { DOG_BADGE_LABEL, INITIAL_CONTACT_FORM_DATA } from './consts'
import { formatPhoneNumber, isValidEmail } from './helpers'
import {
  DogBadge,
  Field,
  FooterRow,
  Form,
  Grid,
  HeaderRow,
  Heading,
  Input,
  Label,
  LinkCard,
  LinkMeta,
  LinksColumn,
  TabletFrame,
  Textarea,
  TinyNote,
  TwoCols,
} from './styles'
import type { ContactFormData, FloorContactPanelProps } from './types'

export const FloorContactPanel = ({
  compact = false,
}: FloorContactPanelProps) => {
  const { t } = useTranslation()
  const { currentLang } = useLanguageContext()
  const lang = (currentLang === 'en' ? 'en' : 'pt') as 'en' | 'pt'

  const [formData, setFormData] = useState<ContactFormData>(
    INITIAL_CONTACT_FORM_DATA,
  )

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target

    if (name === 'phone') {
      setFormData((prev) => ({ ...prev, [name]: formatPhoneNumber(value) }))
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }
  }

  const handleSubmit = (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault()

    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!formData.name || !formData.subject || !formData.message) {
      toastEmmiter(t('contact.requiredFields'), 'error')
      return
    }

    if (!isValidEmail(formData.email)) {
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
          setFormData(INITIAL_CONTACT_FORM_DATA)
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
        <DogBadge>{DOG_BADGE_LABEL[lang]}</DogBadge>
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
