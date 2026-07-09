import * as IoIcons from 'react-icons/fa6'

export type SocialId = 'github' | 'linkedin' | 'instagram'

export type SocialLink = {
  id: SocialId
  iconName: keyof typeof IoIcons
  url: string
}

export const SOCIALS: SocialLink[] = [
  {
    id: 'github',
    iconName: 'FaGithub',
    url: 'https://github.com/PedroVidalDev',
  },
  {
    id: 'linkedin',
    iconName: 'FaLinkedinIn',
    url: 'https://www.linkedin.com/in/pedro-vidal-5a4509255/',
  },
  {
    id: 'instagram',
    iconName: 'FaInstagram',
    url: 'https://www.instagram.com/vidal_pdr?igsh=MXh1c2t3ZTFta2lmdg==',
  },
]
