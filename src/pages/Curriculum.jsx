import PageHead from '../components/PageHead.jsx'
import Roadmap from '../components/Roadmap.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { courses } from '../data/curriculum.js'
import { useLang } from '../i18n/index.jsx'
import { usePageTitle } from '../usePageTitle.js'

export default function Curriculum() {
  const { t, l } = useLang()
  usePageTitle(t('nav.curriculum'))
  return (
    <>
      <PageHead eyebrow={t('curriculum.eyebrow')} title={t('curriculum.title')} lead={t('curriculum.lead')} />
      <section className="section--tight">
        <div className="container">
          <Roadmap />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow={t('curriculum.eyebrow')} title={t('curriculum.roadmapTitle')} />
          <div className="table-wrap glass">
            <table className="table">
              <thead>
                <tr>
                  <th>{t('curriculum.eyebrow')}</th>
                  <th>{t('curriculum.subjects')}</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.id}>
                    <th scope="row">{l(c.title)}</th>
                    <td>
                      {c.subjects.map((s) => (
                        <span key={s.id} className={`chip ${s.placeholder ? 'chip--note' : 'chip--aqua'}`}>{l(s.name)}</span>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}

