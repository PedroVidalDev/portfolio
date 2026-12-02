import emailjs from '@emailjs/browser'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import ContactSignalPanel from 'assets/comic/contact-signal-panel.png'
import { ComicBurst } from 'components/ComicBurst'
import { Icon } from 'components/Icon'
import { FloatingSpiderWeb, SpiderWebDecor } from 'components/SpiderWebDecor'
import { useLanguageContext } from 'contexts/LanguageContext'
import { toastEmmiter } from 'utils/toast'

import {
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
  ContactBurstAnchor,
  ContactChapterTag,
  ContactComicTitle,
  ContactContentGrid,
  ContactEyebrow,
  ContactField,
  ContactFieldLabel,
  ContactFieldsGrid,
  ContactForm,
  ContactFormFooter,
  ContactFormHeader,
  ContactFormNote,
  ContactFormPanel,
  ContactHeaderRow,
  ContactInfoPanel,
  ContactInput,
  ContactIntroBubble,
  ContactLeftColumn,
  ContactLinkArrow,
  ContactLinkCard,
  ContactLinkCopy,
  ContactLinkDescription,
  ContactLinkIcon,
  ContactLinkLabel,
  ContactLinkMeta,
  ContactLinksList,
  ContactMastheadLeft,
  ContactMastheadStrip,
  ContactPageBadge,
  ContactPageSheet,
  ContactPanelDescription,
  ContactPanelTitle,
  ContactSectionContainer,
  ContactSignalCaption,
  ContactSignalCard,
  ContactSignalImage,
  ContactSpiderAccent,
  ContactStamp,
  ContactSubmitButton,
  ContactTextarea,
} from './styles'

const SIGNAL_WORDS = ['PING!', 'SEND!', 'RING!', 'BEEP!']

export const ContactSection = () => {
  const { t } = useTranslation()
  const { currentLang } = useLanguageContext()
  const lang = currentLang as 'en' | 'pt'

  const [signalIndex, setSignalIndex] = useState(0)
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
    <ContactSectionContainer id='contact'>
      <SpiderWebDecor corner='top-left' size={145} opacity={0.24} />
      <SpiderWebDecor corner='top-right' size={135} opacity={0.2} />
      <SpiderWebDecor corner='bottom-left' size={130} opacity={0.18} />
      <SpiderWebDecor corner='bottom-right' size={145} opacity={0.22} />
      <FloatingSpiderWeb
        size={155}
        opacity={0.13}
        top='22%'
        right='3%'
        rotate={15}
      />
      <FloatingSpiderWeb
        size={135}
        opacity={0.12}
        bottom='16%'
        left='2%'
        rotate={-12}
      />
      <ContactSpiderAccent variant='swing' width={114} flip />

      <ContactPageSheet>
        <ContactMastheadStrip>
          <ContactMastheadLeft>
            <ContactPageBadge>{t('contact.comic.pageBadge')}</ContactPageBadge>
            <ContactChapterTag>
              {t('contact.comic.chapterTag')}
            </ContactChapterTag>
          </ContactMastheadLeft>

          <ContactStamp>
            <span>{t('contact.comic.stampTop')}</span>
            <strong>{t('contact.comic.stampBottom')}</strong>
          </ContactStamp>
        </ContactMastheadStrip>

        <ContactHeaderRow>
          <ContactComicTitle>
            <span>{t('contact.contactTitle.part1')}</span>
            {t('contact.contactTitle.part2')}
            {t('contact.contactTitle.part3')}!
          </ContactComicTitle>
          <ContactIntroBubble>{t('contact.contactText')}</ContactIntroBubble>
        </ContactHeaderRow>

        <ContactContentGrid>
          <ContactLeftColumn>
            <ContactSignalCard>
              <ContactSignalCaption>
                {t('contact.comic.signalCaption')}
              </ContactSignalCaption>
              <ContactSignalImage
                src={ContactSignalPanel}
                alt='Comic signal beacon calling Pedro Vidal'
              />
              <ContactBurstAnchor>
                <ComicBurst
                  text={SIGNAL_WORDS[signalIndex % SIGNAL_WORDS.length]}
                  variant='yellow'
                  rotation={10}
                  size='sm'
                  onClick={() => setSignalIndex((prev) => prev + 1)}
                />
              </ContactBurstAnchor>
            </ContactSignalCard>

            <ContactInfoPanel>
              <div>
                <ContactEyebrow>
                  {CONTACT_ALTERNATIVE_EYEBROW[lang]}
                </ContactEyebrow>
                <ContactPanelTitle>
                  {CONTACT_ALTERNATIVE_TITLE[lang]}
                </ContactPanelTitle>
              </div>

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
                          size={18}
                          color='COMIC_INK'
                        />
                      </ContactLinkIcon>

                      <ContactLinkCopy>
                        <ContactLinkLabel>{link.label}</ContactLinkLabel>
                        <ContactLinkDescription>
                          {link.description[lang]}
                        </ContactLinkDescription>
                      </ContactLinkCopy>
                    </ContactLinkMeta>

                    <ContactLinkArrow>
                      <Icon name='FaArrowRight' size={14} color='COMIC_INK' />
                    </ContactLinkArrow>
                  </ContactLinkCard>
                ))}
              </ContactLinksList>
            </ContactInfoPanel>
          </ContactLeftColumn>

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
                  rows={3}
                  placeholder={CONTACT_MESSAGE_HINT[lang]}
                  value={formData.message}
                  onChange={handleInputChange}
                />
              </ContactField>

              <ContactFormFooter>
                <ContactFormNote>{CONTACT_FORM_NOTE[lang]}</ContactFormNote>
                <ContactSubmitButton type='submit'>
                  <Icon name='FaPaperPlane' color='GRAY_0' size={16} />
                  <span>{t('contact.contactButton')}</span>
                </ContactSubmitButton>
              </ContactFormFooter>
            </ContactForm>
          </ContactFormPanel>
        </ContactContentGrid>
      </ContactPageSheet>
    </ContactSectionContainer>
  )
}
