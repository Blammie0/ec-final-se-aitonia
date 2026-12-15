import { Link } from 'react-router-dom'
import { useLang } from '../i18n/index.jsx'

// Шапка внутренней страницы: «хлебные крошки», подпись, заголовок и лид
export default function PageHead({ eyebrow, title, lead, crumb }) {
  const { t } = useLang()
  return (
    <div className="page-head container">
      <div className="crumbs">
        <Link to="/">{t('common.home')}</Link> / {crumb || eyebrow}
      </div>
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
  )
}
