import * as IoIcons from 'react-icons/fa6'

import type { LocalizedString } from 'types/LocalizedString'

export type ContactLinkTone = 'PRIMARY' | 'ACCENT_COOL' | 'ACCENT_WARM'

export type ContactLink = {
  description: LocalizedString
  href: string
  iconName: keyof typeof IoIcons
  label: string
  tone: ContactLinkTone
}

export interface ContactFormData {
  name: string
  subject: string
  email: string
  phone: string
  message: string
}
