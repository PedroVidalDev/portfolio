import emailjs from '@emailjs/browser'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from 'components/Button'
import { Icon } from 'components/Icon'
import { Title } from 'components/Title/styles'
import { useLanguageContext } from 'contexts/LanguageContext'

import {
  CONTACT_ALTERNATIVE_DESCRIPTION,
  CONTACT_ALTERNATIVE_EYEBROW,
  CONTACT_ALTERNATIVE_TITLE,
  CONTACT_FORM_DESCRIPTION,
  CONTACT_FORM_EYEBROW,
  CONTACT_FORM_NOTE,
  CONTACT_FORM_TITLE,
  CONTACT_LINKS,
  CONTACT_MESSAGE_HINT,
} from './consts'
import {
  ContactForm,
  ContactFieldsGrid,
  ContactField,
  ContactFieldLabel,
  ContactFormFooter,
  ContactFormHeader,
  ContactFormNote,
  ContactFormPanel,
  ContactContentGrid,
  ContactEyebrow,
  ContactHero,
  ContactInfoHeader,
  ContactInfoPanel,
  ContactInput,
  ContactIntro,
  ContactLinkArrow,
  ContactLinkCard,
  ContactLinkCopy,
  ContactLinkDescription,
  ContactLinkIcon,
  ContactLinkLabel,
  ContactLinkMeta,
  ContactLinksList,
  ContactPanelDescription,
  ContactPanelTitle,
  ContactSectionContainer,
  ContactTextarea,
} from './styles'
import { toastEmmiter } from 'utils/toast'

export const ContactSection = () => {
  const { t } = useTranslation()
  const { currentLang } = useLanguageContext()
  const lang = currentLang as 'en' | 'pt'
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

      setFormData((prevData) => ({
        ...prevData,
        [name]: formatted,
      }))
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }))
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
        (_response) => {
          toastEmmiter(t('contact.successMessage'), 'success')
          setFormData({
            name: '',
            subject: '',
            email: '',
            phone: '',
            message: '',
          })
        },
        (_err) => {
          toastEmmiter(t('contact.errorMessage'), 'error')
        },
      )
  }

  return (
    <ContactSectionContainer id='contact'>
      <ContactHero>
        <Title>
          <span>{t('contact.contactTitle.part1')}</span>
          {t('contact.contactTitle.part2')}
          {t('contact.contactTitle.part3')}
        </Title>
        <ContactIntro>{t('contact.contactText')}</ContactIntro>
      </ContactHero>

      <ContactContentGrid>
        <ContactInfoPanel>
          <ContactInfoHeader>
            <ContactEyebrow>{CONTACT_ALTERNATIVE_EYEBROW[lang]}</ContactEyebrow>
            <ContactPanelTitle>{CONTACT_ALTERNATIVE_TITLE[lang]}</ContactPanelTitle>
            <ContactPanelDescription>
              {CONTACT_ALTERNATIVE_DESCRIPTION[lang]}
            </ContactPanelDescription>
          </ContactInfoHeader>

          <ContactLinksList>
            {CONTACT_LINKS.map((link) => (
              <ContactLinkCard
                key={link.label}
                href={link.href}
                target='_blank'
                rel='noreferrer'
                $tone={link.tone}
              >
                <ContactLinkMeta>
                  <ContactLinkIcon $tone={link.tone}>
                    <Icon
                      name={link.iconName}
                      size={20}
                      color={link.tone}
                    />
                  </ContactLinkIcon>

                  <ContactLinkCopy>
                    <ContactLinkLabel>{link.label}</ContactLinkLabel>
                    <ContactLinkDescription>
                      {link.description[lang]}
                    </ContactLinkDescription>
                  </ContactLinkCopy>
                </ContactLinkMeta>

                <ContactLinkArrow $tone={link.tone}>
                  <Icon
                    name='FaArrowRight'
                    size={14}
                    color={link.tone}
                  />
                </ContactLinkArrow>
              </ContactLinkCard>
            ))}
          </ContactLinksList>
        </ContactInfoPanel>

        <ContactFormPanel>
          <ContactFormHeader>
            <ContactEyebrow>{CONTACT_FORM_EYEBROW[lang]}</ContactEyebrow>
            <ContactPanelTitle>{CONTACT_FORM_TITLE[lang]}</ContactPanelTitle>
            <ContactPanelDescription>
              {CONTACT_FORM_DESCRIPTION[lang]}
            </ContactPanelDescription>
          </ContactFormHeader>

          <ContactForm onSubmit={handleSubmit}>
            <ContactFieldsGrid>
              <ContactField>
                <ContactFieldLabel htmlFor='contact-name'>
                  {t('contact.inputs.name')}
                </ContactFieldLabel>
                <ContactInput
                  id='contact-name'
                  type='text'
                  name='name'
                  autoComplete='name'
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </ContactField>

              <ContactField>
                <ContactFieldLabel htmlFor='contact-subject'>
                  {t('contact.inputs.subject')}
                </ContactFieldLabel>
                <ContactInput
                  id='contact-subject'
                  type='text'
                  name='subject'
                  autoComplete='off'
                  value={formData.subject}
                  onChange={handleInputChange}
                />
              </ContactField>
            </ContactFieldsGrid>

            <ContactFieldsGrid>
              <ContactField>
                <ContactFieldLabel htmlFor='contact-email'>
                  {t('contact.inputs.email')}
                </ContactFieldLabel>
                <ContactInput
                  id='contact-email'
                  type='email'
                  name='email'
                  autoComplete='email'
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </ContactField>

              <ContactField>
                <ContactFieldLabel htmlFor='contact-phone'>
                  {t('contact.inputs.phone')}
                </ContactFieldLabel>
                <ContactInput
                  id='contact-phone'
                  type='text'
                  name='phone'
                  autoComplete='tel'
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </ContactField>
            </ContactFieldsGrid>

            <ContactField>
              <ContactFieldLabel htmlFor='contact-message'>
                {t('contact.inputs.message')}
              </ContactFieldLabel>
              <ContactTextarea
                id='contact-message'
                name='message'
                rows={8}
                placeholder={CONTACT_MESSAGE_HINT[lang]}
                value={formData.message}
                onChange={handleInputChange}
              />
            </ContactField>

            <ContactFormFooter>
              <ContactFormNote>{CONTACT_FORM_NOTE[lang]}</ContactFormNote>
              <Button
                label={t('contact.contactButton')}
                type='primary'
                color='ACCENT_WARM'
                icon='FaPaperPlane'
                onClick={() => handleSubmit()}
              />
            </ContactFormFooter>
          </ContactForm>
        </ContactFormPanel>
      </ContactContentGrid>
    </ContactSectionContainer>
  )
}
