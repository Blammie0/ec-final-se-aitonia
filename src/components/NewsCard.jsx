import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays } from 'lucide-react'
import { useLang } from '../i18n/index.jsx'

export function formatDate(iso, locale) {
  return new Date(iso).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function NewsCard({ item }) {
  const { t, l } = useLang()
  return (
    <article className="news-card glass">
      <div className="news-card__meta">
        <span className="chip chip--mint">{t(`news.cats.${item.category}`)}</span>
        <time dateTime={item.date}><CalendarDays size={14} /> {formatDate(item.date, t('news.locale'))}</time>
      </div>
      <h3>{l(item.title)}</h3>
      <p>{l(item.excerpt)}</p>
      <Link to={`/news/${item.id}`} className="more-link">{t('news.read')} <ArrowRight size={16} /></Link>
    </article>
  )
}
