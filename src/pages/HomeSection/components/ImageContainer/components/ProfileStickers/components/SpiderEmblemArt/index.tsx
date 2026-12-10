import { useThemeContext } from 'contexts/ThemeContext'

export const SpiderEmblemArt = () => {
  const { isDarkMode } = useThemeContext()

  const outerFill = isDarkMode ? '#dfe6ff' : '#ffffff'
  const outerStroke = isDarkMode ? '#0b0d17' : '#111111'
  const innerFill = isDarkMode ? '#0b0d17' : '#ffd43b'
  const innerStroke = isDarkMode ? '#7b4dff' : '#111111'
  const webStroke = isDarkMode
    ? 'rgba(207, 215, 247, 0.28)'
    : 'rgba(17, 17, 17, 0.22)'
  const spiderColor = isDarkMode ? '#ffffff' : '#111111'

  return (
    <svg viewBox='0 0 76 76' aria-hidden='true'>
      {/* Die-cut outer badge with comic outline */}
      <circle
        cx='38'
        cy='38'
        r='34'
        fill={outerFill}
        stroke={outerStroke}
        strokeWidth='3.5'
      />
      <circle
        cx='38'
        cy='38'
        r='28.5'
        fill={innerFill}
        stroke={innerStroke}
        strokeWidth='3.2'
      />

      {/* Subtle inner comic web rings */}
      <g stroke={webStroke} strokeWidth='1.3' fill='none' strokeLinecap='round'>
        <circle cx='38' cy='38' r='13' />
        <circle cx='38' cy='38' r='22' />
        <path d='M38 10 L38 66 M10 38 L66 38 M18 18 L58 58 M58 18 L18 58' />
      </g>

      {/* Iconic Spider-Man chest spider silhouette */}
      <g
        fill={spiderColor}
        stroke={spiderColor}
        strokeWidth='2.6'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        {/* Head & abdomen */}
        <ellipse cx='38' cy='32' rx='4.4' ry='5.2' stroke='none' />
        <path
          d='M38 36 C43 38 45 46 38 54 C31 46 33 38 38 36 Z'
          stroke='none'
        />

        {/* Left legs */}
        <path d='M35 31 L26 22 L28 15' fill='none' />
        <path d='M34 34 L21 28 L17 22' fill='none' />
        <path d='M34 37 L21 40 L17 48' fill='none' />
        <path d='M35 40 L25 49 L27 59' fill='none' />

        {/* Right legs */}
        <path d='M41 31 L50 22 L48 15' fill='none' />
        <path d='M42 34 L55 28 L59 22' fill='none' />
        <path d='M42 37 L55 40 L59 48' fill='none' />
        <path d='M41 40 L51 49 L49 59' fill='none' />
      </g>
    </svg>
  )
}
