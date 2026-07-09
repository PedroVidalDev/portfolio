import * as IoIcons from 'react-icons/fa6'

import File from 'assets/docs/Pedro Vidal.pdf'
import { SOCIALS } from 'constants/socials'

import type { LocalizedString } from 'types/LocalizedString'

export type ContactLinkTone = 'PRIMARY' | 'ACCENT_COOL' | 'ACCENT_WARM'

type ContactLink = {
  description: LocalizedString
  href: string
  iconName: keyof typeof IoIcons
  label: string
  tone: ContactLinkTone
}

const socialById = Object.fromEntries(
  SOCIALS.map((social) => [social.id, social]),
) as Record<(typeof SOCIALS)[number]['id'], (typeof SOCIALS)[number]>

export const CONTACT_ALTERNATIVE_EYEBROW: LocalizedString = {
  en: 'Alternative routes',
  pt: 'Rotas alternativas',
}

export const CONTACT_ALTERNATIVE_TITLE: LocalizedString = {
  en: 'Form for proposals, links for quick contact.',
  pt: 'Formulário para propostas, links para contato rápido.',
}

export const CONTACT_ALTERNATIVE_DESCRIPTION: LocalizedString = {
  en: 'The idea is simple: proposals with scope go through the form, quick connections can happen through the side channels.',
  pt: 'A lógica é simples: propostas com escopo passam pelo formulário, conexões rápidas podem acontecer pelos canais ao lado.',
}

export const CONTACT_FORM_EYEBROW: LocalizedString = {
  en: 'Direct message',
  pt: 'Mensagem direta',
}

export const CONTACT_FORM_TITLE: LocalizedString = {
  en: 'Tell me what you need',
  pt: 'Me diga do que você precisa',
}

export const CONTACT_FORM_DESCRIPTION: LocalizedString = {
  en: 'A good brief already helps a lot. Goal, context, expected result, stack, deadline, whatever is relevant.',
  pt: 'Um bom briefing já ajuda bastante. Objetivo, contexto, resultado esperado, stack, prazo, o que for relevante.',
}

export const CONTACT_FORM_NOTE: LocalizedString = {
  en: 'Required fields are enough to start. Add phone only if you want a callback there.',
  pt: 'Os campos obrigatórios já bastam para começar. Adicione telefone apenas se quiser retorno por lá.',
}

export const CONTACT_MESSAGE_HINT: LocalizedString = {
  en: 'Context, scope, expected outcome, and any technical detail worth knowing.',
  pt: 'Contexto, escopo, resultado esperado e qualquer detalhe técnico que valha mencionar.',
}

export const CONTACT_LINKS: ContactLink[] = [
  {
    label: 'GitHub',
    description: {
      en: 'Code, experiments, and public repositories.',
      pt: 'Código, experimentos e repositórios públicos.',
    },
    href: socialById.github.url,
    iconName: socialById.github.iconName,
    tone: 'PRIMARY',
  },
  {
    label: 'LinkedIn',
    description: {
      en: 'Professional background and direct networking.',
      pt: 'Trajetória profissional e networking direto.',
    },
    href: socialById.linkedin.url,
    iconName: socialById.linkedin.iconName,
    tone: 'ACCENT_COOL',
  },
  {
    label: 'Instagram',
    description: {
      en: 'A more casual channel if that is your style.',
      pt: 'Um canal mais casual, se essa for a ideia.',
    },
    href: socialById.instagram.url,
    iconName: socialById.instagram.iconName,
    tone: 'ACCENT_WARM',
  },
  {
    label: 'CV',
    description: {
      en: 'PDF version with experience, education, and stack.',
      pt: 'Versão em PDF com experiência, formação e stack.',
    },
    href: File,
    iconName: 'FaFile',
    tone: 'PRIMARY',
  },
]
