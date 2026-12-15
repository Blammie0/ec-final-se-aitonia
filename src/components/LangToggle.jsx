import { useLang } from '../i18n/index.jsx'

export default function LangToggle() {
  const { lang, toggleLang, t } = useLang()
  return (
    <button type="button" className="icon-btn" onClick={toggleLang} aria-label={t('tools.lang')} title={t('tools.lang')}>
      {lang === 'ru' ? 'EN' : 'RU'}
    </button>
  )
}
