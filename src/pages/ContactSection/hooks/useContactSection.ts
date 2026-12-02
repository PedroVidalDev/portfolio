import emailjs from '@emailjs/browser'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'

import { useLanguageContext } from 'contexts/LanguageContext'
import { toastEmmiter } from 'utils/toast'

import { INITIAL_CONTACT_FORM_DATA, SIGNAL_WORDS } from '../consts'
import { formatPhoneNumber, isValidEmail } from '../helpers'
import type { ContactFormData } from '../types'

export const useContactSection = () => {
  const { t } = useTranslation()
  const { currentLang } = useLanguageContext()
  const lang = currentLang as 'en' | 'pt'

  const [signalIndex, setSignalIndex] = useState(0)
  const [formData, setFormData] = useState<ContactFormData>(
    INITIAL_CONTACT_FORM_DATA,
  )

  const handleCycleSignal = () => {
    setSignalIndex((prev) => prev + 1)
  }

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target

    setFormData((prevData) => ({
      ...prevData,
      [name]: name === 'phone' ? formatPhoneNumber(value) : value,
    }))
  }

  const handleSubmit = (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault()

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!formData.name || !formData.subject || !formData.message) {
      toastEmmiter(t('contact.requiredFields'), 'error')
      return
    }

    if (!formData.email || !isValidEmail(formData.email)) {
      toastEmmiter(t('contact.invalidEmail'), 'error')
      return
    }

    emailjs.send(serviceId, templateId, { ...formData }, { publicKey }).then(
      () => {
        toastEmmiter(t('contact.successMessage'), 'success')
        setFormData(INITIAL_CONTACT_FORM_DATA)
      },
      () => {
        toastEmmiter(t('contact.errorMessage'), 'error')
      },
    )
  }

  return {
    lang,
    formData,
    currentSignalWord: SIGNAL_WORDS[signalIndex % SIGNAL_WORDS.length],
    handleCycleSignal,
    handleInputChange,
    handleSubmit,
  }
}
