import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import ru from './ru.js'
import en from './en.js'

const dictionaries = { ru, en }
const LangContext = createContext(null)

function initialLang() {
  const saved = localStorage.getItem('ec-lang')
  return saved === 'en' || saved === 'ru' ? saved : 'ru'
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem('ec-lang', lang)
  }, [lang])

  // t('nav.home') — строка из словаря; {name} подставляется из vars
  const t = useCallback(
    (path, vars) => {
      const value = path.split('.').reduce((o, k) => (o ? o[k] : undefined), dictionaries[lang])
      if (typeof value !== 'string') return path
      return vars ? value.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '') : value
    },
    [lang],
  )

  // l({ ru: '…', en: '…' }) — поле данных на текущем языке
  const l = useCallback((obj) => (obj && typeof obj === 'object' ? obj[lang] ?? obj.ru : obj), [lang])

  const toggleLang = () => setLang((x) => (x === 'ru' ? 'en' : 'ru'))
  return <LangContext.Provider value={{ lang, toggleLang, t, l }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
