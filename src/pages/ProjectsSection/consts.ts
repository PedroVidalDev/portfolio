import FitchaImage from 'assets/projects/fitcha.png'
import SphynxImage from 'assets/projects/sphynx.png'
import TaskvelImage from 'assets/projects/taskvel.png'
import type { ComicBurstVariant } from 'components/ComicBurst'
import type { LocalizedString } from 'types/LocalizedString'

export const PROJECT_BURSTS: Array<{
  text: string
  variant: ComicBurstVariant
}> = [
  { text: 'SHIELD!', variant: 'cyan' },
  { text: 'POWER!', variant: 'yellow' },
  { text: 'DONE!', variant: 'red' },
]

type ProjectsItemType = {
  name: string
  technologies: string[]
  description: LocalizedString
  image: string
  link: string
  deploy?: string
}

export const PROJECTS_ITEMS: ProjectsItemType[] = [
  {
    name: 'Sphynx',
    technologies: [
      'React',
      'TypeScript',
      'Spring Boot',
      'PostgreSQL',
      'Docker',
    ],
    description: {
      en: 'A comprehensive security system designed to prevent unauthorized access, control people flow, and enhance security in public spaces, particularly educational institutions.',
      pt: 'Um sistema de segurança abrangente projetado para prevenir acesso não autorizado, controlar o fluxo de pessoas e aumentar a segurança em espaços públicos, particularmente instituições educacionais.',
    },
    image: SphynxImage,
    link: 'https://github.com/Cliyo',
    deploy: 'https://cliyo.github.io/Sphynx-Enterprise-Website',
  },
  {
    name: 'Fitcha',
    technologies: [
      'TypeScript',
      'React Native',
      'Golang',
      'Gin',
      'OpenAI API',
      'Mercado Pago API',
      'Docker',
      'Nginx',
    ],
    description: {
      en: 'Fitcha is a mobile app for people who train and want to track their progress in a practical way. No spreadsheets, no hassle. Plan your week, start your workout, and log your weights as you move through each machine.',
      pt: 'Fitcha é um app mobile para quem treina e quer acompanhar sua evolução de forma prática. Sem planilha, sem complicação. Monte sua semana, inicie o treino e registre os pesos conforme avança nas máquinas.',
    },
    image: FitchaImage,
    link: 'https://github.com/PedroVidalDev/fitcha',
    deploy: 'https://fitchaofficial.pedrovidaldev.com.br',
  },
  {
    name: 'Taskvel Manager',
    technologies: ['PHP', 'Laravel', 'PostgreSQL', 'CRON Jobs'],
    description: {
      en: 'Taskvel is a task manager application that helps you to manage your daily tasks. It is a simple and easy to use application that helps you to manage your tasks and to-do lists.',
      pt: 'Taskvel é uma aplicação de gerenciamento de tarefas que ajuda você a gerenciar suas tarefas diárias. É uma aplicação simples e fácil de usar que ajuda você a gerenciar suas tarefas e listas de afazeres.',
    },
    image: TaskvelImage,
    link: 'https://github.com/PedroVidalDev/taskvel-manager',
  },
]
