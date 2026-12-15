import { useState } from 'react'
import PageHead from '../components/PageHead.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import { projects, projectCategories } from '../data/projects.js'
import { useLang } from '../i18n/index.jsx'
import { usePageTitle } from '../usePageTitle.js'

export default function Projects() {
  const { t } = useLang()
  usePageTitle(t('nav.projects'))
  const [cat, setCat] = useState('all') // useState: фильтр по категории
  const options = ['all', ...projectCategories].map((c) => ({ id: c, label: t(`projects.cats.${c}`) }))
  const list = cat === 'all' ? projects : projects.filter((p) => p.category === cat)

  return (
    <>
      <PageHead eyebrow={t('projects.eyebrow')} title={t('projects.title')} lead={t('projects.lead')} />
      <section className="section--tight">
        <div className="container">
          <p className="todo-note">{t('projects.note')}</p>
          <CategoryFilter options={options} value={cat} onChange={setCat} label={t('projects.title')} />
          <div className="grid grid--3" style={{ marginTop: 28 }}>
            {list.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
          {list.length === 0 && <p className="lead">{t('projects.empty')}</p>}
        </div>
      </section>
    </>
  )
}
