import PageHead from '../components/PageHead.jsx'
import TeacherCard from '../components/TeacherCard.jsx'
import { teachers } from '../data/teachers.js'
import { useLang } from '../i18n/index.jsx'
import { usePageTitle } from '../usePageTitle.js'

export default function Teachers() {
  const { t } = useLang()
  usePageTitle(t('nav.teachers'))
  return (
    <>
      <PageHead eyebrow={t('teachers.eyebrow')} title={t('teachers.title')} lead={t('teachers.lead')} />
      <section className="section--tight">
        <div className="container">
          <p className="todo-note">{t('teachers.note')}</p>
          <div className="grid grid--3">
            {teachers.map((x) => (
              <TeacherCard key={x.id} teacher={x} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
