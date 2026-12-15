import { useState } from 'react'
import PageHead from '../components/PageHead.jsx'
import NewsCard from '../components/NewsCard.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import { news, newsCategories } from '../data/news.js'
import { useLang } from '../i18n/index.jsx'
import { usePageTitle } from '../usePageTitle.js'

export default function News() {
  const { t } = useLang()
  usePageTitle(t('nav.news'))
  const [cat, setCat] = useState('all') // useState: фильтр по категории
  const options = ['all', ...newsCategories].map((c) => ({ id: c, label: t(`news.cats.${c}`) }))
  const list = (cat === 'all' ? news : news.filter((n) => n.category === cat)).slice().sort((a, b) => b.date.localeCompare(a.date))

  return (
    <>
      <PageHead eyebrow={t('news.eyebrow')} title={t('news.title')} lead={t('news.lead')} />
      <section className="section--tight">
        <div className="container">
          <CategoryFilter options={options} value={cat} onChange={setCat} label={t('news.title')} />
          <div className="grid grid--3" style={{ marginTop: 28 }}>
            {list.map((n) => (
              <NewsCard key={n.id} item={n} />
            ))}
          </div>
          {list.length === 0 && <p className="lead">{t('news.empty')}</p>}
        </div>
      </section>
    </>
  )
}
