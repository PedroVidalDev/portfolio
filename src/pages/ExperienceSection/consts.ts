import * as DiIcons from 'react-icons/di'
import * as IoIcons from 'react-icons/fa6'

import type { LocalizedString } from 'types/LocalizedString'

export type ExperienceSectionValue = 'experience' | 'skills' | 'education'

type ExperienceSectionDefinition = {
  value: ExperienceSectionValue
  icon: keyof typeof IoIcons | keyof typeof DiIcons
  title: LocalizedString
  description: LocalizedString
  panelLabel: LocalizedString
  panelDescription: LocalizedString
}

export const EXPERIENCE_SECTION_INTRO: LocalizedString = {
  en: 'A cleaner view of the work, stack, and studies that support the rest of the portfolio.',
  pt: 'Uma visão mais organizada da trajetória, da stack principal e da formação que sustenta o restante do portfólio.',
}

export const EXPERIENCE_RESUME_LABEL: LocalizedString = {
  en: 'Download CV',
  pt: 'Baixar CV',
}

export const EXPERIENCE_PANEL_SCROLL_OFFSET_PX = 4

export const EXPERIENCE_TAB_TONES = ['yellow', 'cyan', 'purple'] as const

export const EXPERIENCE_BURST_WORDS = [
  'LEVEL UP!',
  'XP +999!',
  'STACK!',
  'PRO!',
] as const

export const EXPERIENCE_SECTIONS: ExperienceSectionDefinition[] = [
  {
    value: 'experience',
    icon: 'FaBagShopping',
    title: {
      en: 'Experience',
      pt: 'Experiência',
    },
    description: {
      en: 'Recent roles, delivery context, and the stacks used in practice.',
      pt: 'Cargos recentes, contexto de entrega e as stacks usadas na prática.',
    },
    panelLabel: {
      en: 'Journey',
      pt: 'Jornada',
    },
    panelDescription: {
      en: 'Hands-on work focused on product delivery, maintenance, and fullstack execution.',
      pt: 'Atuação prática com foco em entrega de produto, manutenção e execução fullstack.',
    },
  },
  {
    value: 'skills',
    icon: 'FaCode',
    title: {
      en: 'Skills',
      pt: 'Habilidades',
    },
    description: {
      en: 'Languages, frameworks, and tooling that actually show up in the daily workflow.',
      pt: 'Linguagens, frameworks e tooling que realmente entram no fluxo diário.',
    },
    panelLabel: {
      en: 'Stack',
      pt: 'Stack',
    },
    panelDescription: {
      en: 'Core technologies across frontend, backend, databases, and engineering workflow.',
      pt: 'Tecnologias centrais entre frontend, backend, bancos de dados e fluxo de engenharia.',
    },
  },
  {
    value: 'education',
    icon: 'FaSchool',
    title: {
      en: 'Education',
      pt: 'Formação',
    },
    description: {
      en: 'Academic base and complementary training that reinforce the practical side.',
      pt: 'Base acadêmica e formações complementares que reforçam o lado prático.',
    },
    panelLabel: {
      en: 'Foundation',
      pt: 'Base',
    },
    panelDescription: {
      en: 'Academic background and certificates that strengthen the technical foundation.',
      pt: 'Formação acadêmica e certificados que fortalecem a base técnica.',
    },
  },
]
