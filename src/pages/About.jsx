import { CheckCircle2 } from 'lucide-react'
import PageHead from '../components/PageHead.jsx'
import Card from '../components/Card.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Button from '../components/Button.jsx'
import FishAccent from '../components/FishAccent.jsx'
import { useLang } from '../i18n/index.jsx'
import { usePageTitle } from '../usePageTitle.js'

export default function About() {
  const { t } = useLang()
  usePageTitle(t('nav.about'))
  const facts = [0, 1, 2, 3]
  const learn = [0, 1, 2]
  const skills = [0, 1, 2, 3, 4, 5]

  return (
    <>
      <PageHead eyebrow={t('about.eyebrow')} title={t('about.title')} lead={t('about.lead')} />

      <section className="section--tight">
        <div className="container grid grid--4">
          {facts.map((i) => (
            <div className="stat glass" key={i}>
              <b className="grad-text" style={{ fontSize: '1.4rem' }}>{t(`about.facts.${i}.1`)}</b>
              <span>{t(`about.facts.${i}.0`)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow={t('about.learnEyebrow')} title={t('about.learnTitle')} />
          <div className="grid grid--3">
            {learn.map((i) => (
              <Card key={i} title={t(`about.learn.${i}.0`)} icon={<b>{i + 1}</b>}>
                <p>{t(`about.learn.${i}.1`)}</p>
              </Card>
            ))}
          </div>
          <p style={{ marginTop: 24 }}>
            <Button to="/curriculum" variant="ghost">{t('nav.curriculum')}</Button>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <SectionHead eyebrow={t('about.skillsEyebrow')} title={t('about.skillsTitle')} />
            <ul className="checklist">
              {skills.map((i) => (
                <li key={i}><CheckCircle2 size={20} /> {t(`about.skills.${i}`)}</li>
              ))}
            </ul>
            <p className="todo-note">{t('about.todo')}</p>
          </div>
          <div style={{ display: 'grid', placeItems: 'center' }}>
            <FishAccent size="lg" shape="card" focus="75% 25%" />
          </div>
        </div>
      </section>
    </>
  )
}
