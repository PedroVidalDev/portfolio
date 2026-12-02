import { useTranslation } from 'react-i18next'
import { useCountUp } from 'hooks/useCountUp'
import { GitOverviewContainer, GitOverviewItem, StatTag } from './styles'

export const GitOverview = () => {
  const { t } = useTranslation()

  const experienceYears = useCountUp(3, 1250, 1)
  const projects = useCountUp(10, 2000, 7)
  const commits = useCountUp(3000, 2500, 2850)

  return (
    <GitOverviewContainer>
      <GitOverviewItem $tone='yellow' $rotate={-1.2}>
        <StatTag>XP</StatTag>
        <strong>{experienceYears}</strong>
        <span>{t('home.gitOverview.experienceYears')}</span>
      </GitOverviewItem>

      <GitOverviewItem $tone='cyan' $rotate={0.9}>
        <StatTag>ARC</StatTag>
        <strong>{projects}+</strong>
        <span>{t('home.gitOverview.projects')}</span>
      </GitOverviewItem>

      <GitOverviewItem $tone='purple' $rotate={-0.8}>
        <StatTag>PWR</StatTag>
        <strong>{commits}+</strong>
        <span>{t('home.gitOverview.commits')}</span>
      </GitOverviewItem>
    </GitOverviewContainer>
  )
}
