import { Link } from 'react-router-dom'
import { useLang } from '../i18n/index.jsx'

// Логотип E|C — SVG, берёт цвет текста, поэтому одинаково читается в обеих темах
export default function Logo() {
  const { t } = useLang()
  return (
    <Link to="/" className="logo" aria-label={`${t('brand.name')} — ${t('nav.home')}`}>
      <svg className="logo__mark" viewBox="0 0 53 32" aria-hidden="true">
        <path d="M0 26.097h23.556v5.903H0zM0 12.931h23.556v5.95H0zM0 0h23.556v5.81H0zM29.678 0H53v5.81H35.66v20.287H53V32H29.678z" fill="currentColor" />
      </svg>
      <span className="logo__text">
        <b>{t('brand.name')}</b>
        <span>{t('brand.dir')}</span>
      </span>
    </Link>
  )
}

