import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../theme.jsx'
import { useLang } from '../i18n/index.jsx'

// Переключатель-«тумблер» в духе скевоморфных контролов нулевых
export default function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const { t } = useLang()
  const dark = theme === 'dark'
  const label = dark ? t('tools.themeLight') : t('tools.themeDark')
  return (
    <button type="button" className="switch" role="switch" aria-checked={dark} onClick={toggle} aria-label={label} title={label}>
      <Sun size={15} aria-hidden="true" />
      <Moon size={15} aria-hidden="true" />
      <span className="switch__knob" />
    </button>
  )
}
