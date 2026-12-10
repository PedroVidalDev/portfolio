import { useTranslation } from 'react-i18next'

import ContactSpiderSwing from 'assets/comic/contact-spider-swing.jpg'
import ContactSpiderSwingSymbiote from 'assets/comic/contact-spider-swing-symbiote.jpg'
import { ComicBurst } from 'components/ComicBurst'
import { FloatingSpiderWeb } from 'components/FloatingSpiderWeb'
import { Icon } from 'components/Icon'
import { SpiderWebDecor } from 'components/SpiderWebDecor'
import { useThemeContext } from 'contexts/ThemeContext'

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
import { useContactSection } from './hooks/useContactSection'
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

export const ContactSection = () => {
  const { t } = useTranslation()
  const { isDarkMode } = useThemeContext()
  const {
    lang,
    formData,
    currentSignalWord,
    handleCycleSignal,
    handleInputChange,
    handleSubmit,
  } = useContactSection()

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
                src={
                  isDarkMode ? ContactSpiderSwingSymbiote : ContactSpiderSwing
                }
                alt={
                  isDarkMode
                    ? 'Symbiote Spider-Man swinging above the New York skyline in front of the full moon'
                    : 'Spider-Man swinging above the city skyline in front of the sun'
                }
              />
              <ContactBurstAnchor>
                <ComicBurst
                  text={currentSignalWord}
                  variant='yellow'
                  rotation={10}
                  size='sm'
                  onClick={handleCycleSignal}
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
                          color='COMIC_ON_LIGHT'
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
