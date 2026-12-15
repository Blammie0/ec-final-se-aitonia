import PageHead from '../components/PageHead.jsx'
import Card from '../components/Card.jsx'
import SectionHead from '../components/SectionHead.jsx'
import PartnersGrid from '../components/PartnersGrid.jsx'
import TechIcon from '../components/TechIcon.jsx'
import Button from '../components/Button.jsx'
import FishAccent from '../components/FishAccent.jsx'
import { roles } from '../data/technologies.js'
import { useLang } from '../i18n/index.jsx'
import { usePageTitle } from '../usePageTitle.js'

export default function Career() {
  const { t, l } = useLang()
  usePageTitle(t('nav.career'))
  return (
    <>
      <PageHead eyebrow={t('career.eyebrow')} title={t('career.title')} lead={t('career.lead')} />

      <section className="section--tight">
        <div className="container">
          <SectionHead title={t('career.rolesTitle')} />
          <div className="grid grid--3">
            {roles.map((r) => (
              <Card key={r.id} icon={<TechIcon name={r.icon} />} title={r.name}>
                <p>{l(r.text)}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title={t('career.stepsTitle')} />
          <ol className="steps">
            {[0, 1, 2].map((i) => (
              <li key={i} className="steps__item glass">
                <span className="steps__n">{i + 1}</span>
                <div>
                  <h3>{t(`career.steps.${i}.0`)}</h3>
                  <p>{t(`career.steps.${i}.1`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title={t('career.partnersTitle')} lead={t('career.partnersText')} />
          <PartnersGrid />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band glass">
            <div>
              <h2>{t('career.becomeTitle')}</h2>
              <p className="lead">{t('career.becomeText')}</p>
              <Button to="/contacts" variant="cta">{t('career.becomeCta')}</Button>
            </div>
            <FishAccent size="md" focus="20% 80%" />
          </div>
        </div>
      </section>
    </>
  )
}
