import type { HeaderSectionId } from 'components/HeaderSection'

import { PAGE_ORDER } from './consts'

export const getInitialSection = (): HeaderSectionId => {
  const hash = window.location.hash.replace('#', '') as HeaderSectionId
  return PAGE_ORDER.includes(hash) ? hash : 'home'
}
