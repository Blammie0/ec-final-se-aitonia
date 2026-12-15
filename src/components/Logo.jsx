import { Link } from 'react-router-dom'
import { useLang } from '../i18n/index.jsx'

// Логотип E|C — SVG, берёт цвет текста, поэтому одинаково читается в обеих темах
export default function Logo() {
  const { t } = useLang()
  return (
    <Link to="/" className="logo" aria-label={`${t('brand.name')} — ${t('nav.home')}`}>
      <svg className="logo__mark" viewBox="0 0 64 40" fill="none" aria-hidden="true">
        <g fill="currentColor">
          <rect x="0" y="9" width="24" height="6" />
          <rect x="0" y="25" width="24" height="6" />
        </g>
        <path d="M62 6H38v28h24" stroke="currentColor" strokeWidth="6" />
      </svg>
      <span className="logo__text">
        <b>{t('brand.name')}</b>
        <span>{t('brand.dir')}</span>
      </span>
    </Link>
  )
}
