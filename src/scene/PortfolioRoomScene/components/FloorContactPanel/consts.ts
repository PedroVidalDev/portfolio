import type { LocalizedString } from 'types/LocalizedString'

import type { ContactFormData } from './types'

export const INITIAL_CONTACT_FORM_DATA: ContactFormData = {
  name: '',
  subject: '',
  email: '',
  phone: '',
  message: '',
}

export const DOG_BADGE_LABEL: LocalizedString = {
  pt: '🐾 Cantinho do Contato',
  en: '🐾 Dog Corner Contact',
}
