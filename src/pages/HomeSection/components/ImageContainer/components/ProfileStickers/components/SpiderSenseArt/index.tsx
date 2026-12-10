import { useThemeContext } from 'contexts/ThemeContext'

export const SpiderSenseArt = () => {
  const { isDarkMode } = useThemeContext()

  const topBoltColor = isDarkMode ? '#33d1dc' : '#ffd43b'
  const bottomBoltColor = isDarkMode ? '#a982ff' : '#ff3b30'
  const haloColor = isDarkMode ? '#dfe6ff' : '#ffffff'

  return (
    <svg viewBox='0 0 64 64' aria-hidden='true'>
      <path
        d='M12 18 L24 10 L21 24 L36 16 L32 29'
        fill='none'
        stroke={haloColor}
        strokeWidth='11'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M8 38 L22 33 L18 46 L34 40 L29 53'
        fill='none'
        stroke={haloColor}
        strokeWidth='11'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M12 18 L24 10 L21 24 L36 16 L32 29'
        fill='none'
        stroke='#111111'
        strokeWidth='7.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M12 18 L24 10 L21 24 L36 16 L32 29'
        fill='none'
        stroke={topBoltColor}
        strokeWidth='3.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M8 38 L22 33 L18 46 L34 40 L29 53'
        fill='none'
        stroke='#111111'
        strokeWidth='7.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M8 38 L22 33 L18 46 L34 40 L29 53'
        fill='none'
        stroke={bottomBoltColor}
        strokeWidth='3.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}
