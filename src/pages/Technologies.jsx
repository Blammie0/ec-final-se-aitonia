import { useState } from 'react'
import PageHead from '../components/PageHead.jsx'
import Card from '../components/Card.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import TechIcon from '../components/TechIcon.jsx'
import { technologies, techGroups } from '../data/technologies.js'
import { useLang } from '../i18n/index.jsx'
import { usePageTitle } from '../usePageTitle.js'

export default function Technologies() {
  const { t, l } = useLang()
  usePageTitle(t('nav.technologies'))
  const [group, setGroup] = useState('all') // useState: активная группа
  const options = techGroups.map((g) => ({ id: g, label: t(`tech.groups.${g}`) }))
  const list = group === 'all' ? technologies : technologies.filter((x) => x.group === group)

  return (
    <>
      <PageHead eyebrow={t('tech.eyebrow')} title={t('tech.title')} lead={t('tech.lead')} />
      <section className="section--tight">
        <div className="container">
          <CategoryFilter options={options} value={group} onChange={setGroup} label={t('tech.title')} />
          <div className="grid grid--3" style={{ marginTop: 28 }}>
            {list.map((x) => (
              <Card key={x.id} icon={<TechIcon name={x.icon} />} title={x.name}>
                <span className="chip chip--aqua" style={{ marginBottom: 10 }}>{t(`tech.groups.${x.group}`)}</span>
                <p><b>{t('tech.why')}:</b> {l(x.why)}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
