import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../theme.jsx'
import { useLang } from '../i18n/index.jsx'

export default function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const { t } = useLang()
  const label = theme === 'dark' ? t('tools.themeLight') : t('tools.themeDark')
  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-label={label} title={label}>
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}
