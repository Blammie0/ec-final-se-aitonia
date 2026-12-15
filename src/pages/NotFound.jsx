import Button from '../components/Button.jsx'
import FishAccent from '../components/FishAccent.jsx'
import { useLang } from '../i18n/index.jsx'
import { usePageTitle } from '../usePageTitle.js'

export default function NotFound() {
  const { t } = useLang()
  usePageTitle(t('notFound.title'))
  return (
    <section className="section">
      <div className="container">
        <div className="glass not-found">
          <FishAccent className="not-found__fish" size="md" />
          <p className="not-found__code grad-text">{t('notFound.code')}</p>
          <h1>{t('notFound.title')}</h1>
          <p className="lead">{t('notFound.text')}</p>
          <Button to="/" variant="cta">{t('notFound.back')}</Button>
        </div>
      </div>
    </section>
  )
}
