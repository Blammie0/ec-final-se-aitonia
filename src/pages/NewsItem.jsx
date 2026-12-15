import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays } from 'lucide-react'
import NotFound from './NotFound.jsx'
import { formatDate } from '../components/NewsCard.jsx'
import Button from '../components/Button.jsx'
import { news } from '../data/news.js'
import { useLang } from '../i18n/index.jsx'
import { usePageTitle } from '../usePageTitle.js'

// Динамическая страница /news/:id
export default function NewsItem() {
  const { id } = useParams()
  const { t, l, lang } = useLang()
  const item = news.find((n) => String(n.id) === id)
  usePageTitle(item ? l(item.title) : t('news.notFoundTitle'))

  if (!item) return <NotFound />

  const others = news.filter((n) => n.id !== item.id).slice(0, 3)

  return (
    <section className="section">
      <div className="container article">
        <div className="crumbs">
          <Link to="/">{t('common.home')}</Link> / <Link to="/news">{t('nav.news')}</Link>
        </div>
        <article className="glass article__body">
          <div className="news-card__meta">
            <span className="chip chip--mint">{t(`news.cats.${item.category}`)}</span>
            <time dateTime={item.date}><CalendarDays size={14} /> {formatDate(item.date, t('news.locale'))}</time>
          </div>
          <h1>{l(item.title)}</h1>
          <p className="lead">{l(item.excerpt)}</p>
          {item.body[lang].map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <Button to="/news" variant="ghost"><ArrowLeft size={18} /> {t('news.back')}</Button>
        </article>

        <h2 style={{ marginTop: 48 }}>{t('news.title')}</h2>
        <ul className="related">
          {others.map((n) => (
            <li key={n.id}><Link to={`/news/${n.id}`}>{l(n.title)}</Link></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
